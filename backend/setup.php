<?php
// backend/setup.php
$message = '';
$status = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $host_input = $_POST['db_host'] ?? 'localhost';
    $port_input = $_POST['db_port'] ?? '3306';
    $username = $_POST['db_username'] ?? 'root';
    $password = $_POST['db_password'] ?? '';
    
    try {
        $host_string = $host_input . ($port_input ? ";port=$port_input" : "");
        // Connect to MySQL without a specific database to create it
        $pdo = new PDO("mysql:host=$host_string;charset=utf8", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // 1. Read schema.sql
        $sql = file_get_contents('schema.sql');
        if ($sql === false) {
            throw new Exception("Could not read schema.sql file.");
        }
        
        // 2. Execute SQL to create DB and Tables
        $pdo->exec($sql);
        
        // 3. Update db.php with the correct host, port, username, and password
        $dbPhpContent = file_get_contents('api/db.php');
        $dbPhpContent = preg_replace("/\\\$host\s*=\s*'.*?';/", "\$host = '$host_string';", $dbPhpContent);
        $dbPhpContent = preg_replace("/\\\$user\s*=\s*'.*?';/", "\$user = '$username';", $dbPhpContent);
        $dbPhpContent = preg_replace("/\\\$pass\s*=\s*'.*?';/", "\$pass = '$password';", $dbPhpContent);
        file_put_contents('api/db.php', $dbPhpContent);
        
        $status = 'success';
        $message = "Database 'vew_db' created successfully and db.php updated!";
    } catch (Exception $e) {
        $status = 'error';
        $message = "Setup Failed: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>VEW Database Setup</title>
    <style>
        body { font-family: sans-serif; background: #f8fafc; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); width: 100%; max-width: 400px; }
        h1 { margin-top: 0; color: #0a2540; font-size: 1.5rem; }
        input { width: 100%; padding: 0.75rem; margin: 1rem 0; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
        button { background: #0052ff; color: white; border: none; padding: 0.75rem 1rem; border-radius: 6px; width: 100%; cursor: pointer; font-size: 1rem; }
        button:hover { background: #0040cc; }
        .success { background: #dcfce7; color: #166534; padding: 1rem; border-radius: 6px; margin-bottom: 1rem; }
        .error { background: #fee2e2; color: #b91c1c; padding: 1rem; border-radius: 6px; margin-bottom: 1rem; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Automatic Database Setup</h1>
        <p style="color: #64748b; font-size: 0.9rem;">This will create the `vew_db` database and configure your API automatically.</p>
        
        <?php if ($status === 'success'): ?>
            <div class="success"><?php echo htmlspecialchars($message); ?></div>
            <p>You can now return to the React Admin Dashboard!</p>
        <?php elseif ($status === 'error'): ?>
            <div class="error"><?php echo htmlspecialchars($message); ?></div>
        <?php endif; ?>

        <form method="POST">
            <label>MySQL Host:</label>
            <input type="text" name="db_host" value="localhost" required>
            
            <label>MySQL Port (MAMP uses 8889):</label>
            <input type="text" name="db_port" value="3306" required>
            
            <label>MySQL Username:</label>
            <input type="text" name="db_username" value="root" required>
            
            <label>MySQL Password:</label>
            <input type="password" name="db_password" placeholder="Leave blank if no password">
            
            <button type="submit">Run Setup</button>
        </form>
    </div>
</body>
</html>
