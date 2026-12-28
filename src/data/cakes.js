/**
 * THE CATALOGUE.
 *
 * This is the only file you edit to change what the shop shows.
 * There is no database and no admin panel - add, edit or delete an entry
 * here, run "npm run build", and push. Vercel redeploys on its own.
 *
 * TO ADD A CAKE TOPPER
 * --------------------
 * 1. Put the photo in  public/img/cakes/
 * 2. Copy one block below, paste it in, and change the fields.
 * 3. Only "title" and at least one image are really needed.
 *
 * FIELDS
 *   slug        short id used in the web address. Letters, numbers, dashes.
 *   title       what customers read. The grid sorts A-Z on this.
 *   category    must match one of CATEGORIES below, or null for none.
 *   price       a number, or null for "Ask us for a price".
 *   available   false shows it greyed out and labelled "Sold out".
 *   featured    true puts it in the standby screen rotation.
 *   tags        extra words the search box also looks at.
 *   images      one entry per photo. The first one is the cover.
 *                 w / h   the photo's real pixel size (stops layout jumping)
 *                 lqip    optional tiny blurred preview shown while loading
 *                 sizes   files to offer; the browser picks one by screen size
 *
 * A MINIMAL ENTRY WITH ONE PHOTO
 *
 *   {
 *       slug: 'gold-number-six',
 *       title: 'Gold Number Six',
 *       category: 'Birthday',
 *       price: 420,
 *       available: true,
 *       featured: false,
 *       tags: ['gold', 'number'],
 *       description: 'Brushed gold number on a slim pick.',
 *       images: [
 *           { w: 1600, h: 2000, lqip: null, sizes: [
 *               { size: 'large', file: 'gold-six.webp', w: 1600 },
 *           ] },
 *       ],
 *   },
 */

/** Filter chips, in the order they appear. Remove one and it disappears. */
export const CATEGORIES = [
    'Birthday',
    'Wedding',
    'Cupcakes',
    'Cheesecakes',
    'Pastries',
    'Custom orders',
];

/** Shown in the header, the loading screen and the standby screen. */
export const SHOP = {
    name: 'Rosxtine',
    tagline: 'Theme cakes on the go',
    currency: '₱',
    standbyAfterSeconds: 20,
    secondsPerSlide: 7,
};

export const CAKES = [
    {
        slug: "acrylic-script-happy-birthday",
        title: "Acrylic Script Happy Birthday",
        category: "Birthday",
        price: 450,
        available: true,
        featured: true,
        tags: ["acrylic","script","rose gold","happy birthday"],
        description:
            "Mirrored rose-gold acrylic script on a food-safe pick. Reads cleanly from across the room and wipes clean for keeping.",
        images: [
        {
            w: 4000, h: 6000,
            lqip: "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAAAQBQCdASoUAB4APqVEmkmmJCKhN/qoAMAUiWIAsRuQE6AAvN0k3wgVwrfnXQSD8BEAAMulp4nz8umH171vYORhKkYxXbGyhwGuOAxtCGV4TeZT5wN9uJeSN8DFhfhqemz692mCsVRLwzrez+nyI+7gbbe/oY/eap+9Ii7DORx6ak79R03ws92ksCdbdISYnfCP1IE6lgT3sOptu3jJAAAA",
            sizes: [
                { size: 'thumb', file: 'pt7m7polndngywnb_thumb.webp', w: 400 },
                { size: 'medium', file: 'pt7m7polndngywnb_medium.webp', w: 800 },
                { size: 'large', file: 'pt7m7polndngywnb_large.webp', w: 1600 },
                { size: 'full', file: 'pt7m7polndngywnb_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "butterfly-cascade-topper",
        title: "Butterfly Cascade Topper",
        category: "Custom orders",
        price: 780,
        available: true,
        featured: true,
        tags: ["butterfly","cascade","tiered","pastel"],
        description:
            "Hand-cut butterflies on fine wire, arranged to spill down the side of a tiered cake. Supplied in three sizes so the cascade tapers.",
        images: [
        {
            w: 4000, h: 6000,
            lqip: "data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAACwBQCdASoUAB4APrVMnkonJCKhsAgA4BaJZACdMoMiALAApg6Gk5i617T+8VOb+Zln0RLr/AAA/pAyKox1h+2tSuOZ7UFgGBlxhwDZ7V8QgeY4etbQ6NrvUsPntcELwmqyypWTSrPEDTKnzqP0eHQ+DS7OOtNz0qIyuvU56phggiN4u3DHY2Xwy34eRKJxhjo/1ZrMpAtEDlPxCG7YQaKIoAA=",
            sizes: [
                { size: 'thumb', file: 'eeywtl3tohqpcvsk_thumb.webp', w: 400 },
                { size: 'medium', file: 'eeywtl3tohqpcvsk_medium.webp', w: 800 },
                { size: 'large', file: 'eeywtl3tohqpcvsk_large.webp', w: 1600 },
                { size: 'full', file: 'eeywtl3tohqpcvsk_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "christening-name-plaque",
        title: "Christening Name Plaque",
        category: "Custom orders",
        price: 520,
        available: true,
        featured: false,
        tags: ["christening","communion","name","personalised"],
        description:
            "Personalised name plaque in brushed gold, paired with a small standing figure. Tell us the name and the date when you order.",
        images: [
        {
            w: 4160, h: 6240,
            lqip: "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABQBQCdASoUAB4APqVCm0mmI6KhN/qoAMAUiWcAzBwYwlG5PFhtrz65U0QgBLqxer6wA8AA/u1h6FhRD6zz3xvao2cl4SsJE97RepmYgIiXg3PISzGwjoofTeumayQdyHN5TvE3pFLgkQoPPiYl5I+d7XXGl62VLPuxyj632fg0j4AAAAA=",
            sizes: [
                { size: 'thumb', file: 'rseetiyjjbbsbk77_thumb.webp', w: 400 },
                { size: 'medium', file: 'rseetiyjjbbsbk77_medium.webp', w: 800 },
                { size: 'large', file: 'rseetiyjjbbsbk77_large.webp', w: 1600 },
                { size: 'full', file: 'rseetiyjjbbsbk77_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "drip-cake-gold-script",
        title: "Drip Cake Gold Script",
        category: "Birthday",
        price: 520,
        available: true,
        featured: false,
        tags: ["gold","script","drip cake","tiered"],
        description:
            "Gold mirror script sized for a two-tier drip cake. The stem is long enough to clear a tall ganache drip without leaning.",
        images: [
        {
            w: 2270, h: 2593,
            lqip: "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAQBQCdASoUABcAPrVKoEunJCMhsBgIAOAWiWMAuzKAAQf9/iLLW8lCcMQKoUMrm3BgAP66TLeUwZNhPZtgFmAdb6tq9hAoRB3XgoK+jIH159yzGzzMRg48njLihDlQoEXhnoY7+gmuQrXEgwXl4i26SJG2/52TsDHEucGtgR/rLk86jkioAAAA",
            sizes: [
                { size: 'thumb', file: 'w1phwlcjjygxwpgr_thumb.webp', w: 400 },
                { size: 'medium', file: 'w1phwlcjjygxwpgr_medium.webp', w: 800 },
                { size: 'large', file: 'w1phwlcjjygxwpgr_large.webp', w: 1600 },
                { size: 'full', file: 'w1phwlcjjygxwpgr_full.webp', w: 2270 },
            ],
        },
        ],
    },

    {
        slug: "eighteenth-birthday-lights",
        title: "Eighteenth Birthday Lights",
        category: "Birthday",
        price: 850,
        available: true,
        featured: true,
        tags: ["18th","milestone","fairy lights","navy"],
        description:
            "Milestone number topper with a warm fairy-light backdrop. Battery pack tucks behind the board; runs about six hours.",
        images: [
        {
            w: 3723, h: 5198,
            lqip: "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAADQBACdASoUABwAPrVOn0onJKKhsAgA4BaJYwCxHzL/2EGVNH+gHNh3o46rHQA5wAD+r8IrvXVhmI3+xXA4tJ2wfneq+ly6i7v7m8iZClbvsxPOvSByHtMKXdUNQl2RqJ6m4Ej3Ji4zeWj3Td2xvs6ef8q0xrWTAAA=",
            sizes: [
                { size: 'thumb', file: 'hfwwlppjxokniggs_thumb.webp', w: 400 },
                { size: 'medium', file: 'hfwwlppjxokniggs_medium.webp', w: 800 },
                { size: 'large', file: 'hfwwlppjxokniggs_large.webp', w: 1600 },
                { size: 'full', file: 'hfwwlppjxokniggs_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "frozen-princess-doll",
        title: "Frozen Princess Doll",
        category: "Birthday",
        price: 690,
        available: true,
        featured: false,
        tags: ["frozen","princess","doll","character","kids"],
        description:
            "Standing princess figure with a sculpted ice-blue gown. Removable from the cake and sturdy enough to keep afterwards.",
        images: [
        {
            w: 5000, h: 3334,
            lqip: "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoUAA0APrVKnkonJCKhsAgA4BaJbACdMoACWp7fLYFVAAD9rIDqbY3klOo+0KuI1I6psdEcMtRy1EvO2LYbomFOhmLYbAH77utYT/pgj2Zooz37Z/fnZAsLOM0qLfPHOAA=",
            sizes: [
                { size: 'thumb', file: 'jx8hmwnj1k2rp6bw_thumb.webp', w: 400 },
                { size: 'medium', file: 'jx8hmwnj1k2rp6bw_medium.webp', w: 800 },
                { size: 'large', file: 'jx8hmwnj1k2rp6bw_large.webp', w: 1600 },
                { size: 'full', file: 'jx8hmwnj1k2rp6bw_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "gold-balloon-birthday-set",
        title: "Gold Balloon Birthday Set",
        category: "Birthday",
        price: 620,
        available: true,
        featured: false,
        tags: ["gold","balloons","happy birthday","peach"],
        description:
            "Gold script topper with a cluster of small gilded balloon spheres on wire. Comes as a set of seven balls plus the script.",
        images: [
        {
            w: 3834, h: 5743,
            lqip: "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAACwAwCdASoUAB4APrVGnUonI6KhsBgMAOAWiUAToAGbf/wMWnb9yAD+r21fZvdI84uVz/X782+UOzhG/22+usdSZlcuXUPIatQRKg1/+PR3PtCOeiPKXhWEIsV2e5fTuGh6s+2tUxs8sHgz//QywAAA",
            sizes: [
                { size: 'thumb', file: '8uwiydyepfrr1bij_thumb.webp', w: 400 },
                { size: 'medium', file: '8uwiydyepfrr1bij_medium.webp', w: 800 },
                { size: 'large', file: '8uwiydyepfrr1bij_large.webp', w: 1600 },
                { size: 'full', file: '8uwiydyepfrr1bij_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "gold-leaf-number-five",
        title: "Gold Leaf Number Five",
        category: "Birthday",
        price: 480,
        available: true,
        featured: false,
        tags: ["gold leaf","number","green","modern"],
        description:
            "Edible gold-leaf number on a slim pick, styled for a single-tier buttercream cake. Any digit from 0 to 9.",
        images: [
        {
            w: 4000, h: 6000,
            lqip: "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAABwBQCdASoUAB4APrVMoUsnJCMhsBgIAOAWiUAXYAXe9W3vVi499pWzbDlm1Q8kDyVwpGTEAP75GHUSbPpnylrsGXuengXi/n8Sn4mL4G5+DPy6ddWXCLFV+gzEvoFx3iBrWuzcY6exmCukhU+MuomwjWVfpAuikuooicp1dJZkqwslXSZDu0cgg8AFTdZIEvHdbRFDypyxkciR6yad2vQOTVkXa9cF5GbHYn9Vt6aOoAAA",
            sizes: [
                { size: 'thumb', file: 'vnjcjy6te1enxgmu_thumb.webp', w: 400 },
                { size: 'medium', file: 'vnjcjy6te1enxgmu_medium.webp', w: 800 },
                { size: 'large', file: 'vnjcjy6te1enxgmu_large.webp', w: 1600 },
                { size: 'full', file: 'vnjcjy6te1enxgmu_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "mr-and-mrs-heart-hoop",
        title: "Mr and Mrs Heart Hoop",
        category: "Wedding",
        price: 950,
        available: true,
        featured: true,
        tags: ["wedding","mr and mrs","heart","hoop","white"],
        description:
            "Open heart hoop in white with Mr & Mrs lettering. Weighted base, so it sits flat on soft icing without tipping.",
        images: [
        {
            w: 2800, h: 1863,
            lqip: "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAABQBACdASoUAA0APrVKn0onJCKhsAgA4BaJQBYjagAqqOJ6F2WWxE94i/gAAPa9FFrlsfeuacXgrcK9a9WG/32GBFD867lUfMr2oSR8yIw5V1AoLfN8JUngAAA=",
            sizes: [
                { size: 'thumb', file: 'e4nksamwsdii3h0t_thumb.webp', w: 400 },
                { size: 'medium', file: 'e4nksamwsdii3h0t_medium.webp', w: 800 },
                { size: 'large', file: 'e4nksamwsdii3h0t_large.webp', w: 1600 },
                { size: 'full', file: 'e4nksamwsdii3h0t_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "number-candle-cupcake-pick",
        title: "Number Candle Cupcake Pick",
        category: "Cupcakes",
        price: 150,
        available: true,
        featured: false,
        tags: ["cupcake","number candle","single serve"],
        description:
            "Single number candle sized for a cupcake rather than a full cake. Sold individually, any digit.",
        images: [
        {
            w: 2684, h: 4021,
            lqip: "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAABwBQCdASoUAB4APrVMn0onJKKhsAgA4BaJZACdMyX+AB6jIVzphg4Q4+rPfWyqgwhJJ5V4AP5qwOUKnKPeqh+WOYuU2t6jtOoMFMn4991lsppr1AcDtaxfJkjwwZZoGJj4rJ6Ay9jdEKOuOK506/ZPy9jovBVtPAaYiQ0L/Am2EB0tqgFs4AAA",
            sizes: [
                { size: 'thumb', file: 'wyag8gdg1bjx2c4u_thumb.webp', w: 400 },
                { size: 'medium', file: 'wyag8gdg1bjx2c4u_medium.webp', w: 800 },
                { size: 'large', file: 'wyag8gdg1bjx2c4u_large.webp', w: 1600 },
                { size: 'full', file: 'wyag8gdg1bjx2c4u_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "pink-tiered-birthday-topper",
        title: "Pink Tiered Birthday Topper",
        category: "Birthday",
        price: 740,
        available: true,
        featured: false,
        tags: ["pink","tiered","happy birthday","letters"],
        description:
            "Full set for a two-tier pink cake: script topper plus individual letter picks to spell a name around the base.",
        images: [
        {
            w: 5304, h: 7952,
            lqip: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADQBQCdASoUAB4APqVEmkmmJCKhN/qoAMAUiUATpmZfhAk0wniQSMHyC8D6j+IKb/Qu6huiT7gAAP7tVxWTa9hBcrLwnUF0MAhWM2yAc2AlX6mTni0psD0l+SnVQmQcl3UW38LV3jopxVRt7M5geixihvPspnfSnQAAAA==",
            sizes: [
                { size: 'thumb', file: 'selh5vitrgc5wbbb_thumb.webp', w: 400 },
                { size: 'medium', file: 'selh5vitrgc5wbbb_medium.webp', w: 800 },
                { size: 'large', file: 'selh5vitrgc5wbbb_large.webp', w: 1600 },
                { size: 'full', file: 'selh5vitrgc5wbbb_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "purple-butterfly-name-plaque",
        title: "Purple Butterfly Name Plaque",
        category: "Custom orders",
        price: 680,
        available: true,
        featured: false,
        tags: ["purple","butterfly","name","personalised"],
        description:
            "Single oversized butterfly with a personalised name board in a warm coral script. Choose the butterfly colour.",
        images: [
        {
            w: 6000, h: 4000,
            lqip: "data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADwAwCdASoUAA0APrVInkmnJCKhMAgA4BaJYgCdAB06LqaF+NFtmeAAAP7m5UgOqxAYnicFl6Bgtgwn1HnZH/pXo2ckT1L8iLTDtB/23CP8dgAiUzbaYcKzbDg91mlcYAA=",
            sizes: [
                { size: 'thumb', file: 'xb2uqegalpke875q_thumb.webp', w: 400 },
                { size: 'medium', file: 'xb2uqegalpke875q_medium.webp', w: 800 },
                { size: 'large', file: 'xb2uqegalpke875q_large.webp', w: 1600 },
                { size: 'full', file: 'xb2uqegalpke875q_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "rose-gold-number-two",
        title: "Rose Gold Number Two",
        category: "Birthday",
        price: 390,
        available: false,
        featured: false,
        tags: ["rose gold","number","balloons","pink"],
        description:
            "Rose-gold number candle with a matching balloon cluster. Currently out of stock — the gold version is available.",
        images: [
        {
            w: 3521, h: 5274,
            lqip: "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAACwBQCdASoUAB4APqlEnkmmI6MhMAwAwBUJYgCxHuI20DvFKExZ7+y5gof08QbKVDta6ZkrpgAAzfEVol3OsdJe/EKX/56g3xW9BTZGVLScFAPzxm3I/5xa8mrXCWEMRtm7FDxhGgVUNEAs0KimLUFK+GlxWV9vv8B3ZKc6s7uebixy4OQRAewQKiWqUwhd/AAAAA==",
            sizes: [
                { size: 'thumb', file: '4ijfufptecgmhner_thumb.webp', w: 400 },
                { size: 'medium', file: '4ijfufptecgmhner_medium.webp', w: 800 },
                { size: 'large', file: '4ijfufptecgmhner_large.webp', w: 1600 },
                { size: 'full', file: '4ijfufptecgmhner_full.webp', w: 2400 },
            ],
        },
        ],
    },

    {
        slug: "space-wedding-figurines",
        title: "Space Wedding Figurines",
        category: "Wedding",
        price: 1150,
        available: true,
        featured: false,
        tags: ["wedding","figurines","novelty","bride and groom"],
        description:
            "Novelty bride-and-groom figurines for couples who would rather not have the traditional pair. Hand-painted, keepsake quality.",
        images: [
        {
            w: 5184, h: 3456,
            lqip: "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAwCdASoUAA0APrVKoUmnJCOhMAgA4BaJZwC/OB6RMzebDxYA+hcQAP5wtwVvb+g85bN+nmaeid4LkKUuL5DmrRbX58tPCDzyBNAA",
            sizes: [
                { size: 'thumb', file: 'kuozkui2sy6cva6x_thumb.webp', w: 400 },
                { size: 'medium', file: 'kuozkui2sy6cva6x_medium.webp', w: 800 },
                { size: 'large', file: 'kuozkui2sy6cva6x_large.webp', w: 1600 },
                { size: 'full', file: 'kuozkui2sy6cva6x_full.webp', w: 2400 },
            ],
        },
        ],
    },
];
