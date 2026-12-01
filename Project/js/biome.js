export class Biome {
    #astroData; // Data from the API
    #biome; // Biome that is set after the user picks their biome

    constructor(data) {
        this.#astroData = data;
    }

    // Returns data array from biomeData
    getBiomes() {
        const { data } = this.#astroData;
        // console.log(data);
        return data;
    }

    // Displays biome(s) that matched the conditions provided by the user, user picks/clicks on biome they are building in
    displayBiomes() {
        const form = document.querySelector("#b-form");
        if (!form.querySelector("#fs")) {
            const biomes = this.getBiomes();
            if (biomes.length > 0) {
                const fieldSet = document.createElement("fieldset");
                fieldSet.id = "fs";
                const legend = document.createElement("legend");
                legend.id = "lgnd";
                legend.textContent = "Choose your biome";
                form.append(legend);
                biomes.forEach(b => {
                    const button = document.createElement("button");
                    button.type = "submit";
                    button.textContent = b.name;
                    button.value = b.name;
                    fieldSet.appendChild(button);
                });
                form.append(fieldSet);
            } else {
                const p = document.createElement("p");
                p.textContent = "No biomes found";
                form.append(p);
            }
        }
    }

    // Removes biome(s) from the form.
    removeBiomes() {
        const form = document.querySelector("#b-form");
        const fieldSet = document.querySelector("#fs");
        const legend = document.querySelector("#lgnd");
        if (fieldSet !== null && legend !== null) {
            fieldSet.remove();
            legend.remove();
        }
    }

    get biome() {
        return this.#biome;
    }

    set biome(b) {
        this.#biome = b;
    }
}