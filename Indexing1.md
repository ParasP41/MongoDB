# Indexing in MongoDB

Indexing is a way to improve query performance by creating a sorted data structure (like **B-Tree**) on a specific field.  
It allows MongoDB to quickly locate documents instead of scanning the whole collection.  
👉 Missing fields are stored as **null** in the index.

- **Without an index:** MongoDB scans the entire collection (**COLLSCAN**).  
- **With an index:** MongoDB uses the index (**IXSCAN**), which is much faster.  

⚡ Note: If you create the index on a field like `age`, MongoDB will use `IXSCAN` for that field, but other fields will still use `COLLSCAN`.

---

## Single Field Index
```js
db.teachers.createIndex({ age: 1 })     // Ascending index
db.teachers.createIndex({ age: -1 })    // Descending index
db.teachers.getIndexes()                // Show all indexes
db.teachers.dropIndex("age_1")          // Drop the index
