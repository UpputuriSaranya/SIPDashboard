
import { Request, Response } from "express";
import db from "../utility/dbmanager";
import { signJwt, verifyJwt } from "../utility/authmanager";
import investors from "../models/sipinvestormodel";

interface PortfolioItem {
    price: number;
    quantity: number;
}

// LOGIN
export const login = (req: Request, res: Response): void => {
    const { email, password } = req.body;

    // Check constant user
    const constantUser = (investors as any[]).find(
        (i: any) => i.email === email && i.password === password
    );

    if (constantUser) {
        const token = signJwt({ investor_id: "INV001" });

        res.status(200).json({
            message: "Login successful",
            token,
            investor_id: "INV001",
            user: {
                id: "INV001",
                name: constantUser.name,
                email: constantUser.email,
            },
        });

        return;
    }

    // Check database user
    const sql = "SELECT * FROM investor WHERE email = ? AND password = ?";

    db.get(sql, [email, password], (err: Error | null, user: any) => {
        if (err) {
            console.error("Database Error during login:", err.message);

            res.status(500).json({
                error: "Database error",
                details: err.message,
            });

            return;
        }

        if (user) {
            const token = signJwt({
                investor_id: user.investor_id,
            });

            res.status(200).json({
                message: "Login successful (Database User)",
                token,
                investor_id: user.investor_id,
                user: {
                    id: user.investor_id,
                    name:
                        user.name ||
                        `${user.first_name || ""} ${user.last_name || ""}`.trim(),
                    email: user.email,
                },
            });

            return;
        }

        res.status(401).json({
            error: "Invalid email or password",
        });
    });
};

// GET ALL TRANSACTIONS
export const getAllTransactions = (
    req: Request,
    res: Response
): void => {
    const sql = `
    SELECT
      txn_id,
      sip_id,
      investor_id,
      fund_id,
      txn_type,
      txn_amount,
      nav_value,
      units_allocated,
      txn_date,
      payment_mode,
      payment_reference,
      transaction_status
    FROM investment_transaction
    ORDER BY txn_date DESC
  `;

    db.all(sql, [], (err: Error | null, rows: any[]) => {
        if (err) {
            console.error("Transaction Fetch Error:", err);

            res.status(500).json({
                error: err.message,
            });

            return;
        }

        res.status(200).json(rows);
    });
};

// GET ALL INVESTORS
export const getAllInvestors = (
    req: Request,
    res: Response
): void => {
    const sql = `
    SELECT
      investor_id,
      first_name,
      middle_name,
      last_name,
      email,
      adhaar_no
    FROM investor
  `;

    db.all(sql, [], (err: Error | null, rows: any[]) => {
        if (err) {
            console.error("Database Error:", err);

            res.status(500).json({
                error: err.message,
            });

            return;
        }

        console.log("All Investors:", rows);

        res.status(200).json(rows);
    });
};

// GET DETAILS
export const getDetails = (
    req: Request,
    res: Response
): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        res.status(401).send("Access denied. No token provided.");
        return;
    }

    const token = authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : authHeader;

    const decoded = verifyJwt(token);

    if (!decoded) {
        res.status(401).send("Invalid token.");
        return;
    }

    const sql =
        "SELECT investor_id, first_name, middle_name, last_name, email, adhaar_no FROM investor";

    db.all(sql, [], (err: Error | null, rows: any[]) => {
        if (err) {
            console.error(
                "Database Error fetching all investor details:",
                err.message
            );

            if (err.message.toLowerCase().includes("no such table")) {
                const mappedInvestors = (investors as any[]).map(
                    (inv: any, index: number) => ({
                        investor_id: `INV${String(index + 1).padStart(3, "0")}`,
                        first_name: inv.name.split(" ")[0] || "",
                        middle_name: "",
                        last_name:
                            inv.name.split(" ").slice(1).join(" ") || "",
                        email: inv.email,
                        adhaar_no: "",
                    })
                );

                res.status(200).json(mappedInvestors);
                return;
            }

            res.status(500).json({
                error: err.message,
            });

            return;
        }

        if (!rows || rows.length === 0) {
            const mappedInvestors = (investors as any[]).map(
                (inv: any, index: number) => ({
                    investor_id: `INV${String(index + 1).padStart(3, "0")}`,
                    first_name: inv.name.split(" ")[0] || "",
                    middle_name: "",
                    last_name:
                        inv.name.split(" ").slice(1).join(" ") || "",
                    email: inv.email,
                    adhaar_no: "",
                })
            );

            res.status(200).json(mappedInvestors);
            return;
        }

        res.status(200).json(rows);
    });
};

// CREATE INVESTOR
export const createInvestor = (
    req: Request,
    res: Response
): void => {
    const {
        investor_id,
        first_name,
        middle_name,
        last_name,
        pancard_no,
        adhaar_no,
        passport_no,
        date_of_birth,
        gender,
        occupation,
        annual_income,
        marital_status,
        education,
        qualification,
        address,
        email,
        password,
    } = req.body;

    const sql = `
        INSERT INTO investor (
            investor_id,
            first_name,
            middle_name,
            last_name,
            pancard_no,
            adhaar_no,
            passport_no,
            date_of_birth,
            gender,
            occupation,
            annual_income,
            marital_status,
            education,
            qualification,
            address,
            email,
            password
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
        investor_id,
        first_name,
        middle_name,
        last_name,
        pancard_no,
        adhaar_no,
        passport_no,
        date_of_birth,
        gender,
        occupation,
        annual_income,
        marital_status,
        education,
        qualification,
        address,
        email,
        password,
    ];

    db.run(sql, params, function (err: Error | null) {
        if (err) {
            console.error("Error creating investor:", err.message);

            res.status(500).json({
                error: err.message,
            });

            return;
        }

        res.status(201).json({
            message: "Investor created successfully",
            investor_id,
        });
    });
};

// GET INVESTOR BY ID
export const getInvestorById = (
    req: Request,
    res: Response
): void => {
    const { investor_id } = req.params;

    const sql = "SELECT * FROM investor WHERE investor_id = ?";

    db.get(sql, [investor_id], (err: Error | null, row: any) => {
        if (err) {
            console.error("Database Error:", err);

            res.status(500).json({
                error: err.message,
            });

            return;
        }

        if (!row) {
            res.status(404).json({
                error: "Investor not found",
            });

            return;
        }

        res.status(200).json(row);
    });
};

// GET HOLDINGS
export const getHoldings = (
    req: Request,
    res: Response
): void => {
    const { investor_id } = req.params;

    if (investor_id === "INV001") {
        res.status(200).json((investors as any[])[0].portfolio);
        return;
    }

    const sql =
        "SELECT * FROM investor_holdings WHERE investor_id = ?";

    db.all(sql, [investor_id], (err: Error | null, rows: any[]) => {
        if (err) {
            console.error("Database error:", err.message);

            if (err.message.includes("no such table")) {
                res.status(200).json([]);
                return;
            }

            res.status(500).json({
                error: err.message,
            });

            return;
        }

        res.status(200).json(rows || []);
    });
};

// GET NETWORTH
export const getNetworth = (
    req: Request,
    res: Response
): void => {
    const { investor_id } = req.params;

    if (investor_id === "INV001") {
        const portfolio: PortfolioItem[] =
            ((investors as any[])[0]?.portfolio || []) as PortfolioItem[];

        const networth = portfolio.reduce(
            (acc: number, item: PortfolioItem) => {
                return acc + item.price * item.quantity;
            },
            0
        );

        res.status(200).json({
            investor_id,
            networth,
        });

        return;
    }

    const sql =
        "SELECT SUM(price * quantity) AS networth FROM holdings WHERE investor_id = ?";

    db.get(
        sql,
        [investor_id],
        (err: Error | null, row: any) => {
            if (err) {
                console.error("Database Error:", err.message);

                if (err.message.includes("no such table")) {
                    res.status(200).json({
                        investor_id,
                        networth: 0,
                    });

                    return;
                }

                res.status(500).json({
                    error: "Database error",
                });

                return;
            }

            res.status(200).json({
                investor_id,
                networth: row?.networth || 0,
            });
        }
    );
};

