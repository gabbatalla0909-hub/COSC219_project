# Minecraft Material Finder by Dallas Kallen & Gabriel Batalla

## What our app does
Our app fetches Minecraft Materials based off of the biome the user specifies to be building in. The app can be ran through a Live Server, where you are initially asked to give the conditions of your biome in a html form, which is used to fetch biomes that match these condtions. Then you are asked to pick your biome from the list given to you, after picking your biome, the app fetches a list of materials that are thematically associated with that biome.

### API(s) used
This app uses the AstroworldMC API and Atlas CDN API, AstroworldMC works with fetches the Biome and Material information, and Atlas CDN fetches the images for the Materials.

#### Design Note
We chose to use a Second API Atlas CDN due to AstroworldMC offering no way to fetch images of materials, this was the quickest solution to this problem, versus alternative ideas such as switching APIs completely or collecting a large folder of Minecraft material images/

##### What we know is imperfect
AstroworldMC can fetch lots of different materials, however it cannot fetch every material, only materials that are unique to specific biomes. This means it won't directly fetch materials that are crafted by players such as wood planks. However wood planks are more aethestically pleasing to build with in comparison to wood logs for example, so we solved this by making the app convert any log materials fetched to plank materials. This however means that it will never fetch logs when giving the user materials. We also decided to make our app never list materials that Atlas CDN cannot find a image for. We use in-game minecraft material ids to fetch the images using Atlas, however some materials do not have in-game ids, or some materials just aren't added to the API yet, so the quicker solution was to just make the app discard these materials completely.

###### AI Statement
AI was used partially during brainstorming the idea for the project, as well as when searching for a alternative API for fetching images.

####### Who did what in the Project

Dallas:
- Worked with fetching the data from both APIs
- Created Biome & Recommendation Classes
- Did some of the CSS

Gabriel:
- Worked with what the User interacts with and most DOM related code
- Worked with Local Storage and implemented the Bookmarks system
- Also did some of the CSS