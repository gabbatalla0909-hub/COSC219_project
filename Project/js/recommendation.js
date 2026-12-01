export class Recommendation {
    #biome;
    constructor(biome) {
        this.#biome = biome;
    }

    /* Takes all the biomes returned from the api, finds the selected biome, filters into a shallow copy array containing only similar biomes based on temperature and category,
    then creates a new array only containing the materials from the similar biomes, then creates a new array with the sub arrays of each biome's materials concatenated into it.
    */

    getMats(biomeData) {
        const { data } = biomeData;
        const biomeWithMats = data.find(b => {
            if (b.name === this.#biome.biome) {
                return b;
            }
        });
        // console.log(biomeWithMats);
        const similarBiomes = data.filter(m => {
            if (m.temperature >= biomeWithMats.temperature && m.category === biomeWithMats.category) {
                return m.temperature;
            }
        });
        const matArrs = similarBiomes.map(ma => ma.uniqueBlocks);
        const mats = matArrs.flat(); // Creates a new array with sub-array elements concatenated into it
        return mats;
    }


    // Helper Method
    getMaterial(name, mats) {
        if (name === null || mats === null) {
            return;
        }
        return mats.find(m => m === name);
    }

    // Helper Method that solves specific issues with finding specific materials
    convertMat(id) {
        if (id.includes("log")) {
            return id.replaceAll("log", "planks");
        }
        return id;
    }

    // Filters material name string into the format of a Minecraft ID
    getId(mat) {
        if (mat === null) {
            return;
        }
        let newMat = mat.toLowerCase();
        if (mat.includes(" ")) {
            newMat = mat.replaceAll(" ", "_").toLowerCase();
        }
        return newMat;
    }
}