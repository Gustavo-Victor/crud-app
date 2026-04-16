
# CRUD Application

A simple CRUD application built with React, Node.js, and Supabase.

## Technologies

- **Frontend**: Vite, [React](https://reactjs.org), [React Icons](npmjs.org/react-icons), [React Toastify](npmjs.org/react-toastify), [Styled Components](styled-components.com), Axios
- **Backend**: [Node.js](nodejs.org), [Express](npmjs.org/express), [Helmet](npmjs.org/helmet), [Cors](npmjs.org/cors), [Dotenv](npmjs.org/dotenv), [PG](npmjs.org/pg)
- **Database**: [Supabase](https://supabase.com/database) (PostgreSQL)


## Features

- Create, read, update, and delete user records
- RESTful API 

## Links 

- [**Backend API**](https://crud-app-09ws.onrender.com/api/users/)
- [**Frontend App**](https://crud-app-six-ruddy.vercel.app/) 

## Installation

### Prerequisites
- Node.js and npm installed
- [Supabase](https://supabase.com/) account and have a database created 
- Knowledgement in React, Node.js and [PostgreSQL](https://www-postgresql-org.translate.goog/)

### Setup

1. Clone the repository
2. Install dependencies:
    (backend)
    ```bash
    cd ./backend ; yarn ;  
    ```
    (frontend)
    ```bash
    cd ./frontend ; yarn ;  
    ```

3. Configure environment variables:
    (backend)
    - Create `.env` file
    - Add Supabase credentials
    - Follow [this file](./backend/.example.env)
    (frontend)
    - Create `.env` file
    - Add Vite API URL credential 
    - Follow [this file](./frontend/.example.env)

4. Start the application:
    (backend)
    ```bash
    cd ./backend ; yarn dev;  
    ```
    (frontend)
    ```bash
    cd ./frontend ; yarn dev;  
    ```

## Usage

- Access the backend at `http://localhost:3000`
- Acess the fronend at `http://localhost:5173`
- Use the UI to manage data

## License

[MIT](./LICENSE)
