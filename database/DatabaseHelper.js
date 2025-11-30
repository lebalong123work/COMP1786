import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'M_Hike_DB';

class DatabaseHelper {
  constructor() {
    this.db = null;
  }

  async initDatabase() {
    if (!this.db) {
      this.db = SQLite.openDatabase(DATABASE_NAME);
      
      await new Promise((resolve, reject) => {
        this.db.transaction((tx) => {
          tx.executeSql(`
            CREATE TABLE IF NOT EXISTS hikes (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              name TEXT,
              location TEXT,
              date TEXT,
              length TEXT,
              difficulty TEXT,
              parking TEXT,
              description TEXT,
              custom1 TEXT,
              custom2 TEXT,
              photo TEXT
            )
          `, [], () => {
            tx.executeSql(`
              CREATE TABLE IF NOT EXISTS observations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                observation TEXT,
                time TEXT,
                comments TEXT,
                hike_id INTEGER,
                FOREIGN KEY(hike_id) REFERENCES hikes(id)
              )
            `, [], () => {
              tx.executeSql(`
                ALTER TABLE hikes ADD COLUMN photo TEXT
              `, [], () => resolve(), () => resolve());
            }, (_, err) => reject(err));
          }, (_, err) => reject(err));
        });
      });
    }
  }

  async addHike(hike) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          `INSERT INTO hikes (name, location, date, length, difficulty, parking, description, custom1, custom2, photo) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            hike.name,
            hike.location,
            hike.date,
            hike.length,
            hike.difficulty,
            hike.parking,
            hike.description || '',
            hike.custom1 || '',
            hike.custom2 || '',
            hike.photo || ''
          ],
          () => resolve(),
          (_, err) => reject(err)
        );
      });
    });
  }

  async updateHike(hike) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          `UPDATE hikes SET name = ?, location = ?, date = ?, length = ?, difficulty = ?, 
           parking = ?, description = ?, custom1 = ?, custom2 = ?, photo = ? WHERE id = ?`,
          [
            hike.name,
            hike.location,
            hike.date,
            hike.length,
            hike.difficulty,
            hike.parking,
            hike.description || '',
            hike.custom1 || '',
            hike.custom2 || '',
            hike.photo || '',
            hike.id
          ],
          () => resolve(),
          (_, err) => reject(err)
        );
      });
    });
  }

  async getAllHikes() {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM hikes',
          [],
          (_, { rows }) => {
            const results = [];
            for (let i = 0; i < rows.length; i++) {
              results.push(rows.item(i));
            }
            resolve(results);
          },
          (_, err) => reject(err)
        );
      });
    });
  }

  async getHikeById(id) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM hikes WHERE id = ?',
          [id],
          (_, { rows }) => {
            if (rows.length > 0) {
              resolve(rows.item(0));
            } else {
              resolve(null);
            }
          },
          (_, err) => reject(err)
        );
      });
    });
  }

  async deleteHike(id) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql('DELETE FROM observations WHERE hike_id = ?', [id], () => {
          tx.executeSql('DELETE FROM hikes WHERE id = ?', [id], () => resolve(), (_, err) => reject(err));
        }, (_, err) => reject(err));
      });
    });
  }

  async deleteAllHikes() {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction(
        (tx) => {
          tx.executeSql('DELETE FROM observations', []);
          tx.executeSql('DELETE FROM hikes', []);
        },
        (error) => {
          reject(error);
        },
        () => {
          resolve();
        }
      );
    });
  }

  async addObservation(observation) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          `INSERT INTO observations (observation, time, comments, hike_id) 
           VALUES (?, ?, ?, ?)`,
          [
            observation.observation,
            observation.time,
            observation.comments || '',
            observation.hikeId
          ],
          () => resolve(),
          (_, err) => reject(err)
        );
      });
    });
  }

  async updateObservation(observation) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          `UPDATE observations SET observation = ?, time = ?, comments = ? WHERE id = ?`,
          [
            observation.observation,
            observation.time,
            observation.comments || '',
            observation.id
          ],
          () => resolve(),
          (_, err) => reject(err)
        );
      });
    });
  }

  async deleteObservation(id) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql('DELETE FROM observations WHERE id = ?', [id], () => resolve(), (_, err) => reject(err));
      });
    });
  }

  async getAllObservationsForHike(hikeId) {
    await this.initDatabase();
    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM observations WHERE hike_id = ?',
          [hikeId],
          (_, { rows }) => {
            const results = [];
            for (let i = 0; i < rows.length; i++) {
              const row = rows.item(i);
              results.push({
                id: row.id,
                observation: row.observation,
                time: row.time,
                comments: row.comments,
                hikeId: row.hike_id
              });
            }
            resolve(results);
          },
          (_, err) => reject(err)
        );
      });
    });
  }
}

export default new DatabaseHelper();

