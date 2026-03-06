const express = require("express");
const router = express.Router();
const db = require("../db");

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1*Math.PI/180) *
    Math.cos(lat2*Math.PI/180) *
    Math.sin(dLon/2) *
    Math.sin(dLon/2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

/*
ADD SCHOOL
POST /addSchool
*/

router.post("/addSchool", (req, res) => {

  const { name, address, latitude, longitude } = req.body;

  if (!name || !address || latitude == null || longitude == null) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const query =
    "INSERT INTO schools(name,address,latitude,longitude) VALUES(?,?,?,?)";

  db.run(query, [name, address, latitude, longitude], function(err) {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "School added successfully",
      id: this.lastID
    });

  });
});

/*
LIST SCHOOLS
GET /listSchools?latitude=..&longitude=..
*/

router.get("/listSchools", (req, res) => {

  const userLat = parseFloat(req.query.latitude);
  const userLon = parseFloat(req.query.longitude);

  if (!userLat || !userLon) {
    return res.status(400).json({
      message: "latitude and longitude are required"
    });
  }

  db.all("SELECT * FROM schools", [], (err, rows) => {

    if (err) {
      return res.status(500).json(err);
    }

    const schools = rows.map(s => {
      const distance = calculateDistance(
        userLat,
        userLon,
        s.latitude,
        s.longitude
      );

      return { ...s, distance };
    });

    schools.sort((a,b) => a.distance - b.distance);

    res.json(schools);
  });
});

module.exports = router;