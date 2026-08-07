const sql = require("mssql/msnodesqlv8");

const config = {
    connectionString:
        "Driver={ODBC Driver 18 for SQL Server};Server=localhost;Database=BlogDB;Trusted_Connection=Yes;TrustServerCertificate=Yes;"
};

module.exports = {
    sql,
    config
};