const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors } = require('./seedHelpers');
const Campground = require('../models/campground');

mongoose.connect('mongodb//localhost:27017/yelp-camp-maptiler', {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true
});
// mongoose.connect(process.env.DB_URL);


const db = mongoose.connection;

db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
    console.log("Database connected");
});

const sample = array => array[Math.floor(Math.random() * array.length)];


const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 300; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            //YOUR USER ID
            author: '692024bbab6a8a3954d216d1',
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam dolores vero perferendis laudantium, consequuntur voluptatibus nulla architecto, sit soluta esse iure sed labore ipsam a cum nihil atque molestiae deserunt!',
            price,
            geometry: {
                type: "Point",
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            },
            images:[{
      url: 'https://res.cloudinary.com/devyj7cps/image/upload/v1763303998/YelpCamp/wolpwv7bcm42cralijji.jpg',
      filename: 'YelpCamp/wolpwv7bcm42cralijji'
    },
    {
      url: 'https://res.cloudinary.com/devyj7cps/image/upload/v1763303998/YelpCamp/vrn9x07jfo16yx5evetk.jpg',
      filename: 'YelpCamp/vrn9x07jfo16yx5evetk'
    }]
        })
        await camp.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
})