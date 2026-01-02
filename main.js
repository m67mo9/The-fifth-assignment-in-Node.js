/******************************************************
*   Assignment 5 — Musicana + Retail Store (Node.js)
*
*   Part 1: ERD
*
*   Musician (musician_id PK, name, street, city, phone)
*   Instrument (instrument_name PK, musical_key)
*   Album (album_id PK, title, copyright, producer_id FK→Musician)
*   Song (song_title PK, author, album_id FK→Album)
*   Plays (musician_id FK, instrument_name FK) PK (musician_id, instrument_name)
*   Performs (musician_id FK, song_title FK) PK (musician_id, song_title)
*
*******************************************************/

/******************************************************
*   Part 2: Schema Mapping
*
* Musician(musician_id PK, name, street, city, phone)
* Instrument(instrument_name PK, musical_key)
* Album(album_id PK, title UNIQUE, copyright, producer_id FK→Musician)
* Song(song_title PK, author, album_id FK→Album)
* Plays(musician_id, instrument_name) PK
* Performs(musician_id, song_title) PK
*
*******************************************************/

const mysql = require("mysql2");

const conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "storedb"
});

// =================== PART 3 — Retail Store =================== //

const queries = [

/************ 1- Create Tables ************/
`CREATE TABLE IF NOT EXISTS Suppliers (
  SupplierID INT AUTO_INCREMENT PRIMARY KEY,
  SupplierName TEXT,
  ContactNumber TEXT
);`,

`CREATE TABLE IF NOT EXISTS Products (
  ProductID INT AUTO_INCREMENT PRIMARY KEY,
  ProductName TEXT,
  Price DECIMAL(10,2),
  StockQuantity INT,
  SupplierID INT,
  FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
);`,

`CREATE TABLE IF NOT EXISTS Sales (
  SaleID INT AUTO_INCREMENT PRIMARY KEY,
  ProductID INT,
  QuantitySold INT,
  SaleDate DATE,
  FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
);`,

/************ 2- Add Category ************/
`ALTER TABLE Products ADD Category TEXT;`,

/************ 3- Remove Category ************/
`ALTER TABLE Products DROP COLUMN Category;`,

/************ 4- Change ContactNumber ************/
`ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15);`,

/************ 5- ProductName NOT NULL ************/
`ALTER TABLE Products MODIFY ProductName TEXT NOT NULL;`,

/************ 6- Inserts ************/
`INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES ('FreshFoods','01001234567');`,

`INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
 VALUES ('Milk',15.00,50,1), ('Bread',10.00,30,1), ('Eggs',20.00,40,1);`,

`INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (1,2,'2025-05-20');`,

/************ 7- Update price of Bread ************/
`UPDATE Products SET Price = 25.00 WHERE ProductName='Bread';`,

/************ 8- Delete Eggs ************/
`DELETE FROM Products WHERE ProductName='Eggs';`,

/************ 9- Total quantity sold ************/
`SELECT ProductID, SUM(QuantitySold) AS TotalSold FROM Sales GROUP BY ProductID;`,

/************ 10- Highest Stock ************/
`SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1;`,

/************ 11- Suppliers start with 'F' ************/
`SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%';`,

/************ 12- Products never sold ************/
`SELECT * FROM Products WHERE ProductID NOT IN (SELECT ProductID FROM Sales);`,

/************ 13- Sales + product name ************/
`SELECT Sales.SaleID, Products.ProductName, SaleDate
 FROM Sales JOIN Products ON Sales.ProductID = Products.ProductID;`,

/************ 14- Create user ************/
`CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY '123';`,
`GRANT SELECT, INSERT, UPDATE ON storedb.* TO 'store_manager'@'localhost';`,

/************ 15- Revoke UPDATE ************/
`REVOKE UPDATE ON storedb.* FROM 'store_manager'@'localhost';`,

/************ 16- Grant DELETE only on Sales table ************/
`GRANT DELETE ON storedb.Sales TO 'store_manager'@'localhost';`

];


queries.forEach(q => {
  conn.query(q, (err) => {
    if(err) console.log(" ERROR:", err.message);
    else console.log(" Executed:", q.split(" ")[0]);
  });
});

// =================== BONUS =================== //
/*
# Write your MySQL query statement below
SELECT v.customer_id,
       COUNT(*) AS count_no_trans
FROM Visits v
LEFT JOIN Transactions t
ON v.visit_id = t.visit_id
WHERE t.transaction_id IS NULL
GROUP BY v.customer_id;

*/

