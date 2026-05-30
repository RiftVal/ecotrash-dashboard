const http = require("http");

const port = 8080;

function random(min, max) {
  return (Math.random() * (max - min) + min).toFixed(0);
}

const server = http.createServer((req, res) => {
  const waste = random(40, 95);
  const air = random(20, 80);
  const temp = random(24, 35);

  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(`
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>EcoTrash Smart Monitoring</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

<style>

body{
    background:#f4f8f4;
    font-family:'Segoe UI',sans-serif;
}

.navbar{
    background:#198754;
}

.hero{
    padding:40px;
    text-align:center;
    color:white;
    background:linear-gradient(135deg,#198754,#20c997);
}

.card{
    border:none;
    border-radius:18px;
    box-shadow:0 4px 15px rgba(0,0,0,0.1);
}

.value{
    font-size:2rem;
    font-weight:bold;
    color:#198754;
}

.footer{
    text-align:center;
    margin-top:30px;
    color:#666;
}

</style>

</head>

<body>

<nav class="navbar navbar-dark">
<div class="container">
<span class="navbar-brand mb-0 h1">
EcoTrash Smart Monitoring Dashboard
</span>
</div>
</nav>

<div class="hero">
<h1>Sustainable Waste Management</h1>
<p>
Supporting SDG 11 (Sustainable Cities),
SDG 12 (Responsible Consumption),
and SDG 13 (Climate Action)
</p>
</div>

<div class="container mt-4">

<div class="row g-4">

<div class="col-md-3">
<div class="card p-3">
<h5>Waste Capacity</h5>
<div class="value">${waste}%</div>
<div class="progress mt-3">
<div class="progress-bar bg-success"
style="width:${waste}%">
</div>
</div>
</div>
</div>

<div class="col-md-3">
<div class="card p-3">
<h5>Air Quality Index</h5>
<div class="value">${air}</div>
<p class="text-muted">AQI</p>
</div>
</div>

<div class="col-md-3">
<div class="card p-3">
<h5>Temperature</h5>
<div class="value">${temp}°C</div>
<p class="text-muted">Environment</p>
</div>
</div>

<div class="col-md-3">
<div class="card p-3">
<h5>Pickup Status</h5>
<div class="value">2 hrs</div>
<p class="text-muted">Next Collection</p>
</div>
</div>

</div>

<div class="row mt-4">

<div class="col-lg-8">
<div class="card p-4">
<h4>Waste Monitoring Overview</h4>

<p>
The EcoTrash platform helps monitor waste levels,
environmental conditions, and collection schedules
to support sustainable urban management.
</p>

<ul>
<li>Real-time waste capacity monitoring</li>
<li>Air quality tracking</li>
<li>Environmental temperature observation</li>
<li>Collection scheduling optimization</li>
</ul>

</div>
</div>

<div class="col-lg-4">
<div class="card p-4">
<h4>Cluster Information</h4>

<table class="table">
<tr>
<td>Running Pod</td>
<td>${process.env.HOSTNAME}</td>
</tr>

<tr>
<td>Platform</td>
<td>Kubernetes</td>
</tr>

<tr>
<td>Environment</td>
<td>AWS EC2</td>
</tr>

<tr>
<td>SDGs</td>
<td>11, 12, 13</td>
</tr>
</table>

</div>
</div>

</div>

<div class="footer">
<hr>
<p>
EcoTrash Dashboard © 2026
</p>
</div>

</div>

</body>
</html>
`);
});

server.listen(port, () => {
  console.log("EcoTrash Dashboard Running on Port", port);
});