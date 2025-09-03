import * as SQLite from 'expo-sqlite';
import { Invoice, InvoiceItem } from '../types';

const db = SQLite.openDatabase('evat_copilot.db');

export const initDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        // Create invoices table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS invoices (
            id TEXT PRIMARY KEY,
            businessName TEXT NOT NULL,
            customerName TEXT NOT NULL,
            amount REAL NOT NULL,
            vatAmount REAL NOT NULL,
            total REAL NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            customerPhone TEXT,
            customerEmail TEXT,
            notes TEXT
          )`
        );

        // Create invoice items table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS invoice_items (
            id TEXT PRIMARY KEY,
            invoiceId TEXT NOT NULL,
            description TEXT NOT NULL,
            quantity INTEGER NOT NULL,
            unitPrice REAL NOT NULL,
            total REAL NOT NULL,
            FOREIGN KEY (invoiceId) REFERENCES invoices (id)
          )`
        );

        // Create settings table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
          )`
        );
      },
      (error) => {
        console.error('Database initialization error:', error);
        reject(error);
      },
      () => {
        console.log('Database initialized successfully');
        resolve();
      }
    );
  });
};

export const saveInvoice = (invoice: Invoice): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          `INSERT INTO invoices (
            id, businessName, customerName, amount, vatAmount, total,
            date, time, customerPhone, customerEmail, notes
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            invoice.id,
            invoice.businessName,
            invoice.customerName,
            invoice.amount,
            invoice.vatAmount,
            invoice.total,
            invoice.date,
            invoice.time,
            invoice.customerPhone || null,
            invoice.customerEmail || null,
            invoice.notes || null,
          ]
        );

        if (invoice.items) {
          invoice.items.forEach((item) => {
            tx.executeSql(
              `INSERT INTO invoice_items (
                id, invoiceId, description, quantity, unitPrice, total
              ) VALUES (?, ?, ?, ?, ?, ?)`,
              [
                item.id,
                invoice.id,
                item.description,
                item.quantity,
                item.unitPrice,
                item.total,
              ]
            );
          });
        }
      },
      (error) => {
        console.error('Save invoice error:', error);
        reject(error);
      },
      () => {
        resolve();
      }
    );
  });
};

export const getInvoices = (): Promise<Invoice[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          'SELECT * FROM invoices ORDER BY date DESC, time DESC',
          [],
          (_, { rows }) => {
            const invoices = rows._array as Invoice[];
            resolve(invoices);
          },
          (_, error) => {
            console.error('Get invoices error:', error);
            reject(error);
            return false;
          }
        );
      }
    );
  });
};

export const getInvoiceById = (id: string): Promise<Invoice | null> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          'SELECT * FROM invoices WHERE id = ?',
          [id],
          (_, { rows }) => {
            const invoice = rows._array[0] as Invoice;
            if (invoice) {
              // Get invoice items
              tx.executeSql(
                'SELECT * FROM invoice_items WHERE invoiceId = ?',
                [id],
                (_, { rows: itemRows }) => {
                  invoice.items = itemRows._array as InvoiceItem[];
                  resolve(invoice);
                },
                (_, error) => {
                  console.error('Get invoice items error:', error);
                  reject(error);
                  return false;
                }
              );
            } else {
              resolve(null);
            }
          },
          (_, error) => {
            console.error('Get invoice error:', error);
            reject(error);
            return false;
          }
        );
      }
    );
  });
};

export const deleteInvoice = (id: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql('DELETE FROM invoice_items WHERE invoiceId = ?', [id]);
        tx.executeSql('DELETE FROM invoices WHERE id = ?', [id]);
      },
      (error) => {
        console.error('Delete invoice error:', error);
        reject(error);
      },
      () => {
        resolve();
      }
    );
  });
};

export const saveSetting = (key: string, value: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
          [key, value]
        );
      },
      (error) => {
        console.error('Save setting error:', error);
        reject(error);
      },
      () => {
        resolve();
      }
    );
  });
};

export const getSetting = (key: string): Promise<string | null> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          'SELECT value FROM settings WHERE key = ?',
          [key],
          (_, { rows }) => {
            const setting = rows._array[0];
            resolve(setting ? setting.value : null);
          },
          (_, error) => {
            console.error('Get setting error:', error);
            reject(error);
            return false;
          }
        );
      }
    );
  });
};