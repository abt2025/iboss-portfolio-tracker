_# Portfolio Tracker Technical Design

## 1. System Architecture

The proposed architecture for the portfolio tracker is a modern, scalable web application with a clear separation of concerns between the frontend, backend, and data storage. This design ensures maintainability, security, and a good user experience.

### High-Level Diagram

```mermaid
graph TD
    subgraph "User Device"
        A[Browser] --> B{Portfolio Tracker Frontend}
    end

    subgraph "Cloud Infrastructure (AWS)"
        B --> C{API Gateway}
        C --> D{Authentication Service}
        C --> E{Portfolio Service}
        C --> F{Data Aggregation Service}

        D --> G[User Database]
        E --> H[Portfolio Database]
        F --> I[IBOSS XML Web Service]
        F --> J[Market Data API]
    end

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#ccf,stroke:#333,stroke-width:2px
    style C fill:#9cf,stroke:#333,stroke-width:2px
    style D fill:#9fc,stroke:#333,stroke-width:2px
    style E fill:#9fc,stroke:#333,stroke-width:2px
    style F fill:#9fc,stroke:#333,stroke-width:2px
    style G fill:#f99,stroke:#333,stroke-width:2px
    style H fill:#f99,stroke:#333,stroke-width:2px
    style I fill:#c99,stroke:#333,stroke-width:2px
    style J fill:#c99,stroke:#333,stroke-width:2px
```

### Component Breakdown

*   **Frontend**: A single-page application (SPA) built with React, providing a responsive and interactive user interface.
*   **Backend**: A set of microservices built with Flask (Python) to handle specific functionalities:
    *   **Authentication Service**: Manages user registration, login, and session management. It will securely store user credentials and handle authentication with the IBOSS API.
    *   **Portfolio Service**: Manages user portfolios, including holdings, transactions, and performance data. It will interact with the internal portfolio database.
    *   **Data Aggregation Service**: Fetches data from the IBOSS API and external market data providers. It will then process and store this data in the appropriate databases.
*   **Databases**:
    *   **User Database**: Stores user account information, encrypted credentials for the IBOSS API, and other user-specific settings.
    *   **Portfolio Database**: Stores information not available from the IBOSS API, such as transaction history, cost basis, and calculated performance metrics.

## 2. Data Model

The internal database will be crucial for storing data not provided by the IBOSS API. Here is a proposed schema for the main tables:

### `users` table
| Column | Data Type | Description |
|---|---|---|
| `id` | `INTEGER` | Primary Key |
| `username` | `VARCHAR` | User's username |
| `password_hash` | `VARCHAR` | Hashed password for the portfolio tracker |
| `iboss_username` | `VARCHAR` | Encrypted username for the IBOSS API |
| `iboss_password` | `VARCHAR` | Encrypted password for the IBOSS API |

### `portfolios` table
| Column | Data Type | Description |
|---|---|---|
| `id` | `INTEGER` | Primary Key |
| `user_id` | `INTEGER` | Foreign key to the `users` table |
| `name` | `VARCHAR` | Name of the portfolio |
| `iboss_account_number` | `VARCHAR` | IBOSS account number |

### `holdings` table
| Column | Data Type | Description |
|---|---|---|
| `id` | `INTEGER` | Primary Key |
| `portfolio_id` | `INTEGER` | Foreign key to the `portfolios` table |
| `symbol` | `VARCHAR` | Ticker symbol of the holding |
| `quantity` | `INTEGER` | Number of shares |
| `average_cost` | `DECIMAL` | Average cost per share |

### `transactions` table
| Column | Data Type | Description |
|---|---|---|
| `id` | `INTEGER` | Primary Key |
| `portfolio_id` | `INTEGER` | Foreign key to the `portfolios` table |
| `symbol` | `VARCHAR` | Ticker symbol |
| `transaction_type` | `VARCHAR` | e.g., 'BUY', 'SELL' |
| `quantity` | `INTEGER` | Number of shares |
| `price` | `DECIMAL` | Price per share |
| `trade_date` | `DATETIME` | Date and time of the trade |

## 3. API Integration Strategy

The Data Aggregation Service will be responsible for all communication with the IBOSS XML Web Service. It will use the SOAP protocol to make requests to the available endpoints.

### Key Operations to Use:
*   `IBossLogin`: To authenticate and get a session token.
*   `GetAccountBalance`: To fetch real-time balance information.
*   `GetAccountInfo`: To get detailed account information.

### Data Synchronization:
*   **Real-time**: Account balances and buying power will be fetched on-demand when the user views their portfolio.
*   **Periodic**: Account information will be synchronized periodically (e.g., once a day) to keep the internal database up-to-date.
*   **Event-driven**: When a user manually adds a transaction, the system will update the holdings and cost basis information.

## 4. Authentication and Authorization

Authentication will be handled using a token-based approach (e.g., JWT). The flow will be as follows:

1.  The user logs in with their portfolio tracker credentials.
2.  The Authentication Service verifies the credentials and generates a JWT.
3.  The JWT is sent to the frontend and stored securely.
4.  For subsequent requests to the backend, the JWT is included in the `Authorization` header.
5.  The backend services validate the JWT before processing the request.

When interacting with the IBOSS API, the backend will use the encrypted IBOSS credentials stored for the user.

## 5. Technology Stack

*   **Frontend**: React, a popular and powerful JavaScript library for building user interfaces.
*   **Backend**: Flask (Python), a lightweight and flexible web framework, suitable for building microservices.
*   **Database**: PostgreSQL, a robust and open-source relational database.
*   **Deployment**: AWS (EC2 for services, RDS for database, S3 for static assets), providing a scalable and reliable infrastructure.

This design provides a solid foundation for building a secure, scalable, and feature-rich portfolio tracker that integrates seamlessly with the IBOSS Trading XML Web Services._
