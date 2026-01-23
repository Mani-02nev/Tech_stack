import React, { useState } from 'react';

function DisplayPage({ userData }) {
    const [query, setQuery] = useState('');
    const [executedQuery, setExecutedQuery] = useState('');
    const [showResults, setShowResults] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const querySuggestions = [
        'SHOW TABLES;',
        'SELECT * FROM students;',
        'SELECT name FROM students;',
        'SELECT name, age FROM students;',
        'SELECT id, regno FROM students;',
        'SELECT * FROM students WHERE age > 20;',
        'SELECT name FROM students WHERE age < 30;',
        'SELECT * FROM students WHERE name LIKE "%John%";',
    ];

    const handleDelete = (index) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            window.dispatchEvent(new CustomEvent('deleteRecord', { detail: index }));
        }
    };

    const handleExecuteQuery = (e) => {
        e.preventDefault();
        setErrorMessage('');

        const trimmedQuery = query.trim().toLowerCase();

        // Check for admin-only queries
        const adminOnlyCommands = ['create', 'update', 'alter', 'delete', 'drop', 'insert', 'grant', 'revoke'];
        const isAdminQuery = adminOnlyCommands.some(cmd => trimmedQuery.startsWith(cmd));

        if (isAdminQuery) {
            setErrorMessage('ERROR 1227: Access denied; you need SUPER privilege for this operation. Contact admin: karuppasamy@02gmail.com');
            setShowResults(false);
            setShowSuggestions(false);
            return;
        }

        // Handle SHOW TABLES query
        if (trimmedQuery === 'show tables;' || trimmedQuery === 'show tables') {
            setExecutedQuery(query.trim());
            setShowResults(true);
            setShowSuggestions(false);
            return;
        }

        // Validate SELECT queries
        if (!trimmedQuery.startsWith('select')) {
            setErrorMessage('ERROR 1064: You have an error in your SQL syntax; only SELECT and SHOW queries are supported');
            setShowResults(false);
            return;
        }

        if (!trimmedQuery.includes('from students')) {
            setErrorMessage('ERROR 1146: Table doesn\'t exist. Use: FROM students');
            setShowResults(false);
            return;
        }

        setExecutedQuery(query.trim());
        setShowResults(true);
        setShowSuggestions(false);
    };

    // Parse query to determine which columns to show
    const getColumnsToShow = () => {
        const lowerQuery = executedQuery.toLowerCase();
        if (lowerQuery.includes('select *')) {
            return ['id', 'name', 'age', 'regno'];
        }

        // Extract column names from SELECT clause
        const selectMatch = lowerQuery.match(/select\s+(.+?)\s+from/);
        if (selectMatch) {
            const columns = selectMatch[1].split(',').map(col => col.trim());
            return columns;
        }

        return ['id', 'name', 'age', 'regno'];
    };

    // Filter data based on WHERE clause
    const getFilteredData = () => {
        const lowerQuery = executedQuery.toLowerCase();

        // Check for WHERE clause
        const whereMatch = lowerQuery.match(/where\s+(.+?)(;|$)/);
        if (!whereMatch) {
            return userData;
        }

        const whereClause = whereMatch[1].trim();

        return userData.filter((record, index) => {
            // Handle age comparisons
            if (whereClause.includes('age >')) {
                const ageValue = parseInt(whereClause.match(/age\s*>\s*(\d+)/)[1]);
                return parseInt(record.age) > ageValue;
            }
            if (whereClause.includes('age <')) {
                const ageValue = parseInt(whereClause.match(/age\s*<\s*(\d+)/)[1]);
                return parseInt(record.age) < ageValue;
            }
            if (whereClause.includes('age =')) {
                const ageValue = parseInt(whereClause.match(/age\s*=\s*(\d+)/)[1]);
                return parseInt(record.age) === ageValue;
            }

            // Handle name LIKE
            if (whereClause.includes('name like')) {
                const nameMatch = whereClause.match(/name\s+like\s+['"](.*?)['"]/);
                if (nameMatch) {
                    const searchTerm = nameMatch[1].replace(/%/g, '');
                    return record.name.toLowerCase().includes(searchTerm.toLowerCase());
                }
            }

            // Handle id comparisons
            if (whereClause.includes('id =')) {
                const idValue = parseInt(whereClause.match(/id\s*=\s*(\d+)/)[1]);
                return (index + 1) === idValue;
            }

            return true;
        });
    };

    const columnsToShow = showResults ? getColumnsToShow() : [];
    const filteredData = showResults ? getFilteredData() : [];

    const handleSuggestionClick = (suggestion) => {
        setQuery(suggestion);
        setShowSuggestions(false);
    };

    return (
        <div className="display-container">
            <div className="database-header">
                <div className="query-input-container">
                    <span className="query-prompt">mysql&gt; </span>
                    <form onSubmit={handleExecuteQuery} style={{ display: 'inline-block', width: 'calc(100% - 60px)', position: 'relative' }}>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setShowSuggestions(true)}
                            className="query-input"
                            placeholder="Type your SQL query... (Press Enter to execute)"
                        />
                        {showSuggestions && query.length === 0 && (
                            <div className="query-suggestions">
                                <div className="suggestions-header">Query Suggestions:</div>
                                {querySuggestions.map((suggestion, index) => (
                                    <div
                                        key={index}
                                        className="suggestion-item"
                                        onClick={() => handleSuggestionClick(suggestion)}
                                    >
                                        {suggestion}
                                    </div>
                                ))}
                            </div>
                        )}
                    </form>
                </div>

                {errorMessage && (
                    <p className="query-error">{errorMessage}</p>
                )}

                {showResults && !errorMessage && (
                    <p className="database-subtitle">
                        {executedQuery.toLowerCase().includes('show tables')
                            ? '1 row in set (0.00 sec)'
                            : filteredData.length === 0
                                ? 'Empty set (0.00 sec)'
                                : `${filteredData.length} row${filteredData.length !== 1 ? 's' : ''} in set (0.00 sec)`
                        }
                    </p>
                )}
            </div>

            {showResults && !errorMessage && executedQuery.toLowerCase().includes('show tables') && (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Tables_in_database</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>students</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

            {showResults && !errorMessage && !executedQuery.toLowerCase().includes('show tables') && (
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                {columnsToShow.includes('id') && <th>id</th>}
                                {columnsToShow.includes('name') && <th>name</th>}
                                {columnsToShow.includes('age') && <th>age</th>}
                                {columnsToShow.includes('regno') && <th>regno</th>}
                                <th>action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((record, index) => {
                                const originalIndex = userData.indexOf(record);
                                return (
                                    <tr key={originalIndex}>
                                        {columnsToShow.includes('id') && <td>{originalIndex + 1}</td>}
                                        {columnsToShow.includes('name') && <td>{record.name}</td>}
                                        {columnsToShow.includes('age') && <td>{record.age}</td>}
                                        {columnsToShow.includes('regno') && <td>{record.regno}</td>}
                                        <td>
                                            <button
                                                className="btn-delete"
                                                onClick={() => handleDelete(originalIndex)}
                                                title="Delete record"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default DisplayPage;
