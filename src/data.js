import author1 from "./images/author_basil.jpg"
import author2 from "./images/author_daisy.jpg"
import author3 from "./images/author_fern.jpg"
import author4 from "./images/author_ivy.jpg"
import author5 from "./images/author_lily.jpg"
import post1 from "./images/post_houseplants.jpg"
import post2 from "./images/post_kill.jpg"
import post3 from "./images/post_quirky.jpg"
import post4 from "./images/post_secret.jpg"
import post5 from "./images/post_vegetable.jpg"


export const data =[
    {
        name: "fern Greenleaf",
        imageUrl : post1,
        authorImageUrl : author3,
        description : `If you thought your Monstera was just sitting quietly in the corner,
                       think again! These houseplants are full of sass, drama, and demands.
                       From diva-like Calatheas that throw a tantrum if you mist them
                       wrong to ferns that seem to love dying for attention, we’re here
                       to introduce you to the plant kingdom’s most dramatic members.`,
        header : "Houseplants with Attitude: Meet the Divas of Your Living Room",
        id: "1", 
        likes : 9,
        liked : false
    },
    {
        name: "Daisy Digwell",
        imageUrl : post4,
        authorImageUrl : author2,
        description : `Your plants aren’t just photosynthesising - oh no, they’re plotting.
                       While you’re sleeping, your ficus is texting the succulents about
                       that time you forgot to water them, and your pothos is busy spreading
                       rumours. Explore the underground (or should we say under-soil) world
                       of plant socialisation!`,
        header : "The Untold Secret Social Lives of Plants",
        id: "2", 
        likes : 20,
        liked : false
    },
    {
        name: "Ivy Sproutson",
        imageUrl : post5,
        authorImageUrl : author4,
        description : `Gardening doesn’t have to be hard, especially if you’re
                       a pro at doing as little as possible! Here’s your guide
                       to growing veggies that practically take care of themselves,
                       so you can binge-watch your favorite shows while your garden
                       does all the heavy lifting.`,
        header : "Vegetable Gardening for Lazy People",
        id: "3", 
        likes : 7,
        liked : false
    },
    {
        name: "Lily Thistleton",
        imageUrl : post3,
        authorImageUrl : author5,
        description : `If your thumb is more brown than green, this post
                       is for you. We’ve gathered the hardiest, most
                       un-killable plants that can survive even the worst neglect.
                       You’d practically have to insult them daily to make them die
                       - and even then, they might just thrive out of spite!`,
        header : "Plants You Can’t Kill (Unless You’re Actively Trying)",
        id: "4", 
        likes : 2,
        liked : false
    },
    {
        name: "Basil Bloomfield",
        imageUrl : post2,
        authorImageUrl : author1,
        description : `Why settle for ordinary plants when you can have a garden
                       full of characters? From the playful bounce of the Sensitive
                       Plant to the dramatic movements of the Venus Flytrap,
                       we’ll introduce you to some quirky plant pals that are
                       sure to add a little fun and flair to your garden. Get 
                       ready to grow a crew with serious personality!`,
        header : "Grow Your Own Quirky Garden Gang",
        id: "5", 
        likes : 20,
        liked : false
    }
]