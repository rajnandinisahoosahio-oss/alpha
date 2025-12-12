/**
 * Mock Movie Data
 * 
 * Purpose: Provide sample movie data for the Netflix clone
 * - Each movie object contains: id, title, image, description, category
 * - Images use Unsplash for high-quality placeholder images
 * - Categories: Trending, Action, Comedy, Horror, Romance, Documentaries
 * - This data would typically come from an API in a production app
 */

export const categories = [
    {
        id: 1,
        title: "Trending Now",
        movies: [
            {
                id: 1,
                title: "The Midnight Sky",
                image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop",
                description: "A lone scientist in the Arctic races to contact a crew of astronauts returning home to a mysterious global catastrophe.",
                rating: "8.5"
            },
            {
                id: 2,
                title: "Extraction",
                image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
                description: "A black-market mercenary who has nothing to lose is hired to rescue the kidnapped son of an imprisoned international crime lord.",
                rating: "7.8"
            },
            {
                id: 3,
                title: "The Old Guard",
                image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
                description: "A covert team of immortal mercenaries is suddenly exposed and must now fight to keep their identity a secret.",
                rating: "8.2"
            },
            {
                id: 4,
                title: "Project Power",
                image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
                description: "On the streets of New Orleans, word begins to spread about a mysterious new pill that unlocks superpowers.",
                rating: "7.5"
            },
            {
                id: 5,
                title: "Enola Holmes",
                image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
                description: "When Enola Holmes-Sherlock's teen sister-discovers her mother missing, she sets off to find her.",
                rating: "8.0"
            },
            {
                id: 6,
                title: "The Trial of the Chicago 7",
                image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
                description: "The story of 7 people on trial stemming from various charges surrounding the uprising at the 1968 Democratic National Convention.",
                rating: "8.8"
            }
        ]
    },
    {
        id: 2,
        title: "Action & Adventure",
        movies: [
            {
                id: 7,
                title: "Thunder Force",
                image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
                description: "In a world where supervillains are commonplace, two childhood best friends reunite after one devises a treatment.",
                rating: "7.2"
            },
            {
                id: 8,
                title: "Army of the Dead",
                image: "https://images.unsplash.com/photo-1574267432644-f610f5b45ad4?w=400&h=600&fit=crop",
                description: "Following a zombie outbreak in Las Vegas, a group of mercenaries take the ultimate gamble.",
                rating: "7.9"
            },
            {
                id: 9,
                title: "Red Notice",
                image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
                description: "An Interpol agent tracks the world's most wanted art thief.",
                rating: "8.1"
            },
            {
                id: 10,
                title: "The Gray Man",
                image: "https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=400&h=600&fit=crop",
                description: "When the CIA's most skilled operative-whose true identity is known to none-accidentally uncovers dark agency secrets.",
                rating: "7.6"
            },
            {
                id: 11,
                title: "Tyler Rake 2",
                image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop",
                description: "Tyler Rake, a fearless black market mercenary, embarks on the most deadly extraction of his career.",
                rating: "8.3"
            },
            {
                id: 12,
                title: "6 Underground",
                image: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&h=600&fit=crop",
                description: "Six individuals from all around the globe, each the very best at what they do, have been chosen.",
                rating: "7.4"
            }
        ]
    },
    {
        id: 3,
        title: "Comedy",
        movies: [
            {
                id: 13,
                title: "Murder Mystery",
                image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=400&h=600&fit=crop",
                description: "A New York cop and his wife go on a European vacation to reinvigorate the spark in their marriage.",
                rating: "7.0"
            },
            {
                id: 14,
                title: "The Wrong Missy",
                image: "https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=400&h=600&fit=crop",
                description: "Tim thinks he's invited the woman of his dreams on a work retreat to Hawaii, but he's made a terrible mistake.",
                rating: "6.8"
            },
            {
                id: 15,
                title: "Hubie Halloween",
                image: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=400&h=600&fit=crop",
                description: "Despite his devotion to his hometown of Salem, Hubie Dubois is a figure of mockery for kids and adults alike.",
                rating: "6.5"
            },
            {
                id: 16,
                title: "The Kissing Booth 3",
                image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop",
                description: "It's the summer before Elle heads to college, and she's facing the hardest decision of her life.",
                rating: "7.1"
            },
            {
                id: 17,
                title: "Yes Day",
                image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=600&fit=crop",
                description: "A mom and dad who usually say no decide to say yes to their kids' wildest requests.",
                rating: "7.3"
            },
            {
                id: 18,
                title: "Don't Look Up",
                image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
                description: "Two low-level astronomers must go on a giant media tour to warn mankind of an approaching comet.",
                rating: "8.4"
            }
        ]
    },
    {
        id: 4,
        title: "Horror & Thriller",
        movies: [
            {
                id: 19,
                title: "Fear Street Trilogy",
                image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
                description: "A circle of teenage friends accidentally encounter the ancient evil responsible for a series of brutal murders.",
                rating: "8.2"
            },
            {
                id: 20,
                title: "The Platform",
                image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop",
                description: "A vertical prison with one cell per level. Two people per cell. One only food platform and two minutes per day to feed.",
                rating: "8.5"
            },
            {
                id: 21,
                title: "Bird Box",
                image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
                description: "Five years after an ominous unseen presence drives most of society to suicide, a mother and her two children make a desperate bid.",
                rating: "7.8"
            },
            {
                id: 22,
                title: "His House",
                image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
                description: "A refugee couple makes a harrowing escape from war-torn South Sudan, but then they struggle to adjust to their new life.",
                rating: "7.9"
            },
            {
                id: 23,
                title: "The Ritual",
                image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
                description: "A group of college friends reunite for a trip to the forest, but encounter a menacing presence in the woods.",
                rating: "7.6"
            },
            {
                id: 24,
                title: "Gerald's Game",
                image: "https://images.unsplash.com/photo-1574267432644-f610f5b45ad4?w=400&h=600&fit=crop",
                description: "A woman accidentally kills her husband during a kinky game. Handcuffed to her bed with no hope of rescue.",
                rating: "7.4"
            }
        ]
    },
    {
        id: 5,
        title: "Romance",
        movies: [
            {
                id: 25,
                title: "To All the Boys",
                image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop",
                description: "A teenage girl's secret love letters are exposed and her love life goes from imaginary to out of control.",
                rating: "8.0"
            },
            {
                id: 26,
                title: "Purple Hearts",
                image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=400&h=600&fit=crop",
                description: "In spite of their many differences, Cassie and Luke fall in love while sharing a common goal.",
                rating: "7.7"
            },
            {
                id: 27,
                title: "The Half of It",
                image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=600&fit=crop",
                description: "When smart but cash-strapped teen Ellie Chu agrees to write a love letter for a jock, she doesn't expect to become his friend.",
                rating: "8.1"
            },
            {
                id: 28,
                title: "Love Hard",
                image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
                description: "An LA girl unlucky in love falls for an East Coast guy on a dating app and decides to surprise him for the holidays.",
                rating: "7.3"
            },
            {
                id: 29,
                title: "Through My Window",
                image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
                description: "Raquel's longtime crush on her next-door neighbor turns into something more when he starts developing feelings for her.",
                rating: "7.5"
            },
            {
                id: 30,
                title: "The Notebook",
                image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
                description: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom.",
                rating: "8.9"
            }
        ]
    },
    {
        id: 6,
        title: "Documentaries",
        movies: [
            {
                id: 31,
                title: "Our Planet",
                image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
                description: "Explores the natural wonders of our planet and reveals the impact of climate change on all living creatures.",
                rating: "9.3"
            },
            {
                id: 32,
                title: "The Social Dilemma",
                image: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&h=600&fit=crop",
                description: "Explores the dangerous human impact of social networking, with tech experts sounding the alarm on their own creations.",
                rating: "8.7"
            },
            {
                id: 33,
                title: "Tiger King",
                image: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=400&h=600&fit=crop",
                description: "A rivalry between big cat eccentrics takes a dark turn when one of them is accused of hiring a hitman.",
                rating: "8.5"
            },
            {
                id: 34,
                title: "My Octopus Teacher",
                image: "https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=400&h=600&fit=crop",
                description: "A filmmaker forges an unusual friendship with an octopus living in a South African kelp forest.",
                rating: "9.0"
            },
            {
                id: 35,
                title: "The Last Dance",
                image: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop",
                description: "Charting the rise of the 1990s Chicago Bulls, led by Michael Jordan, one of the most notable dynasties in sports history.",
                rating: "9.1"
            },
            {
                id: 36,
                title: "David Attenborough: A Life on Our Planet",
                image: "https://images.unsplash.com/photo-1574267432644-f610f5b45ad4?w=400&h=600&fit=crop",
                description: "One man has seen more of the natural world than any other. A unique celebration of planet Earth.",
                rating: "9.2"
            }
        ]
    }
];

// Featured movie for the Hero section
export const featuredMovie = {
    id: 100,
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl. Join Eleven and the gang as they battle the forces of the Upside Down.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop",
    logo: "Stranger Things",
    rating: "9.1",
    year: "2016",
    maturity: "16+",
    seasons: "4 Seasons"
};
