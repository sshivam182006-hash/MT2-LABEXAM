
// Select Database
use("eventsDB");

// Initial Setup
db.events.insertMany([
    {
        id: 1,
        name: "Web Dev Bootcamp",
        club: "Coding Club",
        category: "Technical",
        fee: 200,
        seatsLeft: 30
    },
    {
        id: 2,
        name: "Photography Walk",
        club: "Photo Club",
        category: "Cultural",
        fee: 100,
        seatsLeft: 0
    },
    {
        id: 3,
        name: "24-Hour Hackathon",
        club: "Coding Club",
        category: "Technical",
        fee: 300,
        seatsLeft: 12
    },
    {
        id: 4,
        name: "Classical Dance Night",
        club: "Dance Club",
        category: "Cultural",
        fee: 150,
        seatsLeft: 40
    },
    {
        id: 5,
        name: "Startup Pitch",
        club: "E-Cell",
        category: "Business",
        fee: 250,
        seatsLeft: 8
    },
    {
        id: 6,
        name: "Quiz Mania",
        club: "Quiz Club",
        category: "General",
        fee: 50,
        seatsLeft: 0
    }
]);

// Q5. New Event

db.events.insertOne({
    id: 7,
    name: "AI Workshop",
    club: "Coding Club",
    category: "Technical",
    fee: 180,
    seatsLeft: 25
});

// Display all Technical events
db.events.find({
    category: "Technical"
});

// Q6. Fee Search

db.events.find(
    { fee: { $gte: 100, $lte: 250 } },
    { _id: 0, name: 1, fee: 1 }
);

// Q7. Open Registrations

db.events.find({
    category: { $in: ["Technical", "Business"] },
    seatsLeft: { $gt: 0 }
}).sort({ fee: 1 });

// Q8. Fee Revision

// Increase Cultural event fee by 25
db.events.updateMany(
    { category: "Cultural" },
    { $inc: { fee: 25 } }
);

// Add featured tag without duplicates
db.events.updateOne(
    { id: 1 },
    { $addToSet: { tags: "featured" } }
);

// Q9. End-of-day Registration Update

db.events.bulkWrite([
    // 1. Insert event with ID 8
    {
        insertOne: {
            document: {
                id: 8,
                name: "Coding Competition",
                club: "Coding Club",
                category: "Technical",
                fee: 150,
                seatsLeft: 20
            }
        }
    },

    // 2. Reduce seatsLeft of event 4 by 5
    {
        updateOne: {
            filter: { id: 4 },
            update: { $inc: { seatsLeft: -5 } }
        }
    },

    // 3. Set fee of event 12 to 120
    {
        updateOne: {
            filter: { id: 12 },
            update: { $set: { fee: 120 } },
            upsert: true
        }
    },

    // 4. Delete events having zero seats
    {
        deleteMany: {
            filter: { seatsLeft: 0 }
        }
    }
]);

// Display final records
db.events.find();
