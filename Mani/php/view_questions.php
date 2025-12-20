<?php
// session_start();
// // Security check: only admins can access
// if (!isset($_SESSION['user_role']) || $_SESSION['user_role'] !== 'admin') {
//     header('Location: index.php');
//     exit();
// }

include 'db.php';

// Handle delete request securely
if (isset($_GET['delete'])) {
    $id_to_delete = intval($_GET['delete']);
    
    $stmt = $conn->prepare("DELETE FROM questions WHERE id = ?");
    $stmt->bind_param("i", $id_to_delete);
    $stmt->execute();
    $stmt->close();
    
    header("Location: view_questions.php");
    exit();
}

$result = $conn->query("SELECT * FROM questions ORDER BY unit, id ASC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <title>View Questions</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
</head>
<body class="container mt-5">
    <h1>All Questions</h1>
    <a href="admin.php" class="btn btn-secondary mb-3">⬅ Back to Dashboard</a>
    <a href="add_question.php" class="btn btn-primary mb-3">➕ Add New Question</a>
    
    <table class="table table-bordered table-striped">
        <thead class="table-dark">
            <tr>
                <th>ID</th>
                <th>Unit</th>
                <th>Question</th>
                <th>Options</th>
                <th>Correct Answer</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            <?php while($row = $result->fetch_assoc()) { ?>
            <tr>
                <td><?= htmlspecialchars($row['id']) ?></td>
                <td><?= htmlspecialchars($row['unit']) ?></td>
                <td><?= htmlspecialchars($row['question']) ?></td>
                <td>
                    1) <?= htmlspecialchars($row['option1']) ?><br>
                    2) <?= htmlspecialchars($row['option2']) ?><br>
                    3) <?= htmlspecialchars($row['option3']) ?><br>
                    4) <?= htmlspecialchars($row['option4']) ?>
                </td>
                <td>Option <?= htmlspecialchars($row['correct']) ?></td>
                <td>
                    <a href="edit_question.php?id=<?= $row['id'] ?>" class="btn btn-warning btn-sm">✏ Edit</a>
                    <a href="?delete=<?= $row['id'] ?>" class="btn btn-danger btn-sm" onclick="return confirm('Are you sure?');">❌ Delete</a>
                </td>
            </tr>
            <?php } ?>
        </tbody>
    </table>
</body>
</html>