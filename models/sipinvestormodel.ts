export interface PortfolioItem {
    name: string;
    price: number;
    quantity: number;
}

export interface Investor {
    name: string;
    email: string;
    password: string;
    mobile: string;
    portfolio: PortfolioItem[];
}

const investors: Investor[] = [
    {
        name: "Saranya",
        email: "saranya@gmail.com",
        password: "saranya2005",
        mobile: "9876543210",
        portfolio: [
            { name: "ICICI MF", price: 4000, quantity: 1000 },
            { name: "IRCTC stock", price: 3000, quantity: 3000 },
            { name: "Real Estate at VIJ", price: 10000, quantity: 1 }
        ]
    }
];

export default investors;