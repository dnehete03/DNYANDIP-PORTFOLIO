import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import ContactMessage from '../models/ContactMessage.js';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');
const backupFilePath = path.join(dataDir, 'contact_messages_backup.json');

// Ensure data directory exists
const ensureDataDir = () => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

/**
 * Reads local messages backup array from disk.
 */
export const getLocalMessages = () => {
  try {
    ensureDataDir();
    if (!fs.existsSync(backupFilePath)) {
      return [];
    }
    const raw = fs.readFileSync(backupFilePath, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('⚠️ [Backup Store Error] Could not read backup file:', err.message);
    return [];
  }
};

/**
 * Saves a message to disk so no inquiry is ever lost if MongoDB is offline or pending IP whitelist.
 */
export const saveFallbackMessage = (messageData) => {
  try {
    ensureDataDir();
    const messages = getLocalMessages();
    const newRecord = {
      id: 'local_' + crypto.randomUUID(),
      ...messageData,
      status: 'new',
      isRead: false,
      syncedToMongo: false,
      createdAt: new Date().toISOString(),
    };
    messages.push(newRecord);
    fs.writeFileSync(backupFilePath, JSON.stringify(messages, null, 2), 'utf8');
    console.log(`💾 [Local Backup Store] Message saved to disk backup: ${newRecord.id} (From: ${newRecord.name})`);
    return newRecord;
  } catch (err) {
    console.error('❌ [Local Backup Store Error] Failed to write backup to disk:', err.message);
    return {
      id: 'local_tmp_' + Date.now(),
      ...messageData,
      createdAt: new Date().toISOString(),
    };
  }
};

/**
 * Syncs un-synced local backup messages to MongoDB Atlas once connected.
 */
export const syncBackupMessagesToMongoDB = async () => {
  if (mongoose.connection.readyState !== 1) return { synced: 0 };

  try {
    const messages = getLocalMessages();
    const unSynced = messages.filter((m) => !m.syncedToMongo);

    if (unSynced.length === 0) return { synced: 0 };

    let count = 0;
    for (const msg of unSynced) {
      try {
        await ContactMessage.create({
          name: msg.name,
          email: msg.email,
          company: msg.company || '',
          subject: msg.subject,
          message: msg.message,
          status: msg.status || 'new',
          isRead: msg.isRead || false,
          ipAddress: msg.ipAddress || '',
          userAgent: msg.userAgent || '',
          createdAt: msg.createdAt ? new Date(msg.createdAt) : new Date(),
        });
        msg.syncedToMongo = true;
        count++;
      } catch (insertErr) {
        console.error('⚠️ [Sync To Mongo Error] Failed to sync item:', insertErr.message);
      }
    }

    if (count > 0) {
      fs.writeFileSync(backupFilePath, JSON.stringify(messages, null, 2), 'utf8');
      console.log(`🔄 [MongoDB Sync] Successfully synced ${count} backup messages to MongoDB Atlas.`);
    }

    return { synced: count };
  } catch (err) {
    console.error('⚠️ [Sync To Mongo Exception]:', err.message);
    return { synced: 0, error: err.message };
  }
};
