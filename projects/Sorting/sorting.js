const hsvHexMap = new Map([
  [1, '#FF0000'], [2, '#FF0400'], [3, '#FF0800'], [4, '#FF0D00'], [5, '#FF1100'], [6, '#FF1500'], [7, '#FF1900'], [8, '#FF1E00'], [9, '#FF2200'], [10, '#FF2600'],
  [11, '#FF2A00'], [12, '#FF2F00'], [13, '#FF3300'], [14, '#FF3700'], [15, '#FF3C00'], [16, '#FF4000'], [17, '#FF4400'], [18, '#FF4800'], [19, '#FF4D00'], [20, '#FF5100'],
  [21, '#FF5500'], [22, '#FF5900'], [23, '#FF5E00'], [24, '#FF6200'], [25, '#FF6600'], [26, '#FF6A00'], [27, '#FF6E00'], [28, '#FF7300'], [29, '#FF7700'], [30, '#FF7B00'],
  [31, '#FF8000'], [32, '#FF8400'], [33, '#FF8800'], [34, '#FF8C00'], [35, '#FF9000'], [36, '#FF9500'], [37, '#FF9900'], [38, '#FF9D00'], [39, '#FFA200'], [40, '#FFA600'],
  [41, '#FFAA00'], [42, '#FFAE00'], [43, '#FFB200'], [44, '#FFB700'], [45, '#FFBB00'], [46, '#FFBF00'], [47, '#FFC300'], [48, '#FFC800'], [49, '#FFCC00'], [50, '#FFD000'],
  [51, '#FFD400'], [52, '#FFD900'], [53, '#FFDD00'], [54, '#FFE100'], [55, '#FFE500'], [56, '#FFEA00'], [57, '#FFEE00'], [58, '#FFF200'], [59, '#FFF700'], [60, '#FFFB00'],
  [61, '#FFFF00'], [62, '#FBFF00'], [63, '#F7FF00'], [64, '#F2FF00'], [65, '#EEFF00'], [66, '#EAFF00'], [67, '#E6FF00'], [68, '#E1FF00'], [69, '#DDFF00'], [70, '#D9FF00'],
  [71, '#D4FF00'], [72, '#D0FF00'], [73, '#CCFF00'], [74, '#C8FF00'], [75, '#C3FF00'], [76, '#BFFF00'], [77, '#BBFF00'], [78, '#B7FF00'], [79, '#B2FF00'], [80, '#AEFF00'],
  [81, '#AAFF00'], [82, '#A6FF00'], [83, '#A2FF00'], [84, '#9DFF00'], [85, '#99FF00'], [86, '#95FF00'], [87, '#90FF00'], [88, '#8CFF00'], [89, '#88FF00'], [90, '#84FF00'],
  [91, '#80FF00'], [92, '#7BFF00'], [93, '#77FF00'], [94, '#73FF00'], [95, '#6EFF00'], [96, '#6AFF00'], [97, '#66FF00'], [98, '#62FF00'], [99, '#5EFF00'], [100, '#59FF00'],
  [101, '#55FF00'], [102, '#51FF00'], [103, '#4DFF00'], [104, '#48FF00'], [105, '#44FF00'], [106, '#40FF00'], [107, '#3CFF00'], [108, '#37FF00'], [109, '#33FF00'], [110, '#2FFF00'],
  [111, '#2AFF00'], [112, '#26FF00'], [113, '#22FF00'], [114, '#1EFF00'], [115, '#1AFF00'], [116, '#15FF00'], [117, '#11FF00'], [118, '#0DFF00'], [119, '#08FF00'], [120, '#04FF00'],
  [121, '#00FF00'], [122, '#00FF04'], [123, '#00FF08'], [124, '#00FF0D'], [125, '#00FF11'], [126, '#00FF15'], [127, '#00FF19'], [128, '#00FF1E'], [129, '#00FF22'], [130, '#00FF26'],
  [131, '#00FF2A'], [132, '#00FF2F'], [133, '#00FF33'], [134, '#00FF37'], [135, '#00FF3C'], [136, '#00FF40'], [137, '#00FF44'], [138, '#00FF48'], [139, '#00FF4D'], [140, '#00FF51'],
  [141, '#00FF55'], [142, '#00FF59'], [143, '#00FF5E'], [144, '#00FF62'], [145, '#00FF66'], [146, '#00FF6A'], [147, '#00FF6F'], [148, '#00FF73'], [149, '#00FF77'], [150, '#00FF7B'],
  [151, '#00FF80'], [152, '#00FF84'], [153, '#00FF88'], [154, '#00FF8C'], [155, '#00FF90'], [156, '#00FF95'], [157, '#00FF99'], [158, '#00FF9D'], [159, '#00FFA2'], [160, '#00FFA6'],
  [161, '#00FFAA'], [162, '#00FFAE'], [163, '#00FFB3'], [164, '#00FFB7'], [165, '#00FFBB'], [166, '#00FFBF'], [167, '#00FFC3'], [168, '#00FFC8'], [169, '#00FFCC'], [170, '#00FFD0'],
  [171, '#00FFD4'], [172, '#00FFD9'], [173, '#00FFDD'], [174, '#00FFE1'], [175, '#00FFE5'], [176, '#00FFEA'], [177, '#00FFEE'], [178, '#00FFF2'], [179, '#00FFF7'], [180, '#00FFFB'],
  [181, '#00FFFF'], [182, '#00FBFF'], [183, '#00F7FF'], [184, '#00F2FF'], [185, '#00EEFF'], [186, '#00EAFF'], [187, '#00E5FF'], [188, '#00E1FF'], [189, '#00DDFF'], [190, '#00D9FF'],
  [191, '#00D4FF'], [192, '#00D0FF'], [193, '#00CCFF'], [194, '#00C8FF'], [195, '#00C3FF'], [196, '#00BFFF'], [197, '#00BBFF'], [198, '#00B7FF'], [199, '#00B2FF'], [200, '#00AEFF'],
  [201, '#00AAFF'], [202, '#00A6FF'], [203, '#00A2FF'], [204, '#009DFF'], [205, '#0099FF'], [206, '#0095FF'], [207, '#0091FF'], [208, '#008CFF'], [209, '#0088FF'], [210, '#0084FF'],
  [211, '#0080FF'], [212, '#007BFF'], [213, '#0077FF'], [214, '#0073FF'], [215, '#006FFF'], [216, '#006AFF'], [217, '#0066FF'], [218, '#0062FF'], [219, '#005EFF'], [220, '#0059FF'],
  [221, '#0055FF'], [222, '#0051FF'], [223, '#004CFF'], [224, '#0048FF'], [225, '#0044FF'], [226, '#0040FF'], [227, '#003CFF'], [228, '#0037FF'], [229, '#0033FF'], [230, '#002FFF'],
  [231, '#002BFF'], [232, '#0026FF'], [233, '#0022FF'], [234, '#001EFF'], [235, '#0019FF'], [236, '#0015FF'], [237, '#0011FF'], [238, '#000DFF'], [239, '#0008FF'], [240, '#0004FF'],
  [241, '#0000FF'], [242, '#0400FF'], [243, '#0800FF'], [244, '#0D00FF'], [245, '#1100FF'], [246, '#1500FF'], [247, '#1900FF'], [248, '#1E00FF'], [249, '#2200FF'], [250, '#2600FF'],
  [251, '#2A00FF'], [252, '#2F00FF'], [253, '#3300FF'], [254, '#3700FF'], [255, '#3C00FF'], [256, '#4000FF'], [257, '#4400FF'], [258, '#4800FF'], [259, '#4C00FF'], [260, '#5100FF'],
  [261, '#5500FF'], [262, '#5900FF'], [263, '#5D00FF'], [264, '#6200FF'], [265, '#6600FF'], [266, '#6A00FF'], [267, '#6F00FF'], [268, '#7300FF'], [269, '#7700FF'], [270, '#7B00FF'],
  [271, '#8000FF'], [272, '#8400FF'], [273, '#8800FF'], [274, '#8C00FF'], [275, '#9000FF'], [276, '#9500FF'], [277, '#9900FF'], [278, '#9D00FF'], [279, '#A200FF'], [280, '#A600FF'],
  [281, '#AA00FF'], [282, '#AE00FF'], [283, '#B300FF'], [284, '#B700FF'], [285, '#BB00FF'], [286, '#BF00FF'], [287, '#C300FF'], [288, '#C800FF'], [289, '#CC00FF'], [290, '#D000FF'],
  [291, '#D500FF'], [292, '#D900FF'], [293, '#DD00FF'], [294, '#E100FF'], [295, '#E600FF'], [296, '#EA00FF'], [297, '#EE00FF'], [298, '#F200FF'], [299, '#F700FF'], [300, '#FB00FF'],
  [301, '#FF00FF'], [302, '#FF00FB'], [303, '#FF00F7'], [304, '#FF00F2'], [305, '#FF00EE'], [306, '#FF00EA'], [307, '#FF00E6'], [308, '#FF00E1'], [309, '#FF00DD'], [310, '#FF00D9'],
  [311, '#FF00D4'], [312, '#FF00D0'], [313, '#FF00CC'], [314, '#FF00C8'], [315, '#FF00C3'], [316, '#FF00BF'], [317, '#FF00BB'], [318, '#FF00B7'], [319, '#FF00B3'], [320, '#FF00AE'],
  [321, '#FF00AA'], [322, '#FF00A6'], [323, '#FF00A1'], [324, '#FF009D'], [325, '#FF0099'], [326, '#FF0095'], [327, '#FF0090'], [328, '#FF008C'], [329, '#FF0088'], [330, '#FF0084'],
  [331, '#FF0080'], [332, '#FF007B'], [333, '#FF0077'], [334, '#FF0073'], [335, '#FF006F'], [336, '#FF006A'], [337, '#FF0066'], [338, '#FF0062'], [339, '#FF005E'], [340, '#FF0059'],
  [341, '#FF0055'], [342, '#FF0051'], [343, '#FF004D'], [344, '#FF0048'], [345, '#FF0044'], [346, '#FF0040'], [347, '#FF003C'], [348, '#FF0037'], [349, '#FF0033'], [350, '#FF002F'],
  [351, '#FF002B'], [352, '#FF0026'], [353, '#FF0022'], [354, '#FF001E'], [355, '#FF001A'], [356, '#FF0015'], [357, '#FF0011'], [358, '#FF000D'], [359, '#FF0008'], [360, '#FF0004']
]);

const SortingManager = {

    sortButton: document.getElementById("sort-button"),
    speed: 1,
    step: 0,
    animationInterval: null,

    canvas: document.getElementById("canvas"),
    ctx: this.canvas.getContext("2d"),
    input: document.getElementById("word-input"),

    rem: parseFloat(getComputedStyle(document.documentElement).fontSize),

    string_map: null,

    font_size: 1,
    x_floor: Number(10),
    y_floor: Number(0),

    color_multiplier: 1,

    max_word_col: null,
    max_words: null,
    word_capacity: null,

    pointer: 0,
    sort_step_performed: false,
    sort_success_flag: false,

    x_shift_map: {},
    y_shift_map: {},
    color_map: {},

    sort() {
        // setInterval is a recursive function, no need to call this.draw()
        // again from within itself
        // get final input before sorting
        clearInterval(this.animationInterval);
        this.animationInterval = null;

        this.get_input();
        this.animationInterval = setInterval(() => this.bubble_sort(), this.speed);
    },

    get_input() {
        const str_vals = this.input.value;
        const str_list = str_vals.split(" ");
        const string_map = {};
        let size = 0;
        for (i in str_list) {
            size++;
            if (size > this.word_capacity) {
                this.max_words = this.word_capacity;
                break;
            }

            string_map[i] = str_list[i].toLowerCase();
        }

        this.max_words = size;

        this.color_multiplier = 360/size;

        this.string_map = string_map;
    },

    print(word_ind) {
        const x = this.x_floor + (Number(this.x_shift_map[word_ind]) * (this.rem * 8));
        const y = this.y_floor + (Number(this.y_shift_map[word_ind]) + 1) * Number(this.rem);

        this.ctx.fillStyle = hsvHexMap.get(Math.floor((Number(word_ind) + Number(1)) * Number(this.color_multiplier)));
        this.ctx.fillText(this.string_map[word_ind], x, y);
    },

    print_white(word_ind) {
        const x = this.x_floor + (Number(this.x_shift_map[word_ind]) * (this.rem * 8));
        const y = this.y_floor + (Number(this.y_shift_map[word_ind]) + 1) * Number(this.rem);

        this.ctx.fillStyle = 'white';
        this.ctx.fillText(this.string_map[word_ind], x, y);
    },

    highlight(index) {
        // TODO clear previous

        const x = this.x_floor + (Number(this.x_shift_map[index]) * (this.rem * 8));
        const y = this.y_floor + (Number(this.y_shift_map[index]) + 1) * Number(this.rem) - Number(this.rem) + (0.25 * this.rem);

        this.ctx.fillStyle = hsvHexMap.get(Math.floor((Number(index) + Number(1)) * Number(this.color_multiplier)));
        this.ctx.fillRect(x, y, 100, 1*this.rem);

        this.print_white(index);

    },

    clear_highlight(index) {
        const x = this.x_floor + (Number(this.x_shift_map[index]) * (this.rem * 8));
        const y = this.y_floor + (Number(this.y_shift_map[index]) + 1) * Number(this.rem) - Number(this.rem) + (0.25 * this.rem);

        this.ctx.clearRect(x, y, 100, 1*this.rem);
        this.print(index);
    },

    clear_and_draw() {
        // importantly, this does not check for inputs again
        this.clear();

        let x_shift = 0;
        let y_shift = 0;
        let max_word_counter = 0;
        let column_counter = 0;

        for (ind in this.string_map) {
            if (ind === 'change_position') {
                continue;
            }

            this.print(ind);

            max_word_counter++;
            y_shift++;

            if (max_word_counter > this.max_word_col) {
                x_shift++;
                y_shift = 0;
                max_word_counter = 0;
                column_counter++;
            }

            if (column_counter === 4) {
                break;
            }
        }

        // importantly, this adds a timestep
        this.step++;
    },

    bubble_sort() {
        
        // highlight comparison
        if (this.step === 0) {
            if (this.pointer > 0) {
                this.clear_highlight(this.pointer-1);
            }
            this.highlight(this.pointer);
            this.highlight(this.pointer+1);
            this.step++;
        } else if (this.step === 1) {
            if (!this.sort_success_flag) {
                this.bubble_sort_step();
            } else {
                clearInterval(this.animationInterval);
                this.animationInterval = null;
            }
            this.clear_and_draw();
            this.highlight(this.pointer-1);
            this.highlight(this.pointer);
            this.step = 0;
        }
        
    },

    bubble_sort_step() {
        const curr_ind = this.pointer;
        const next_ind = this.pointer + 1;

        if (this.pointer === 0) {
            this.sort_step_performed = false;
        };

        if (this.string_map[curr_ind] > this.string_map[next_ind]) {
            this.swap_pos(curr_ind, next_ind);
            this.sort_step_performed = true;
        };

        if (curr_ind+1 == this.max_words) {
            this.pointer = 0;
            if (!this.sort_step_performed) {
                this.sort_success_flag = true;
            };
        } else {
            this.pointer++;
        };
        
    },

    active_text_box() {
        this.get_input();
        this.clear();

        let x_shift = 0;
        let y_shift = 0;
        let max_word_counter = 0;
        let column_counter = 0;

        for (ind in this.string_map) {

            this.x_shift_map[ind] = x_shift;
            this.y_shift_map[ind] = y_shift;
            this.color_map[ind] = 

            max_word_counter++;
            y_shift++;

            this.print(ind);

            if (max_word_counter > this.max_word_col) {
                x_shift++;
                y_shift = 0;
                max_word_counter = 0;
                column_counter++;
            }

            if (column_counter === 4) {
                break;
            }
        }
    },

    set_sort_button() {
        this.ctx.font = `${this.font_size}rem sans-serif`
        this.sortButton.addEventListener('click', () => this.sort());
    },

    swap_pos(old_ind, new_ind) {
        this.string_map['change_position'] = this.string_map[old_ind]
        this.string_map[old_ind] = this.string_map[new_ind]
        this.string_map[new_ind] = this.string_map['change_position']
    },

    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },

    init() {
        this.set_max_word_col();
        this.set_word_capacity();
        this.set_sort_button();

        if (this.animationInterval) return;
        this.animationInterval = setInterval(() => this.active_text_box(), this.speed);
    },
    
    set_max_word_col() {
        this.max_word_col = Math.floor(500 / this.rem) - 1;
    },

    set_word_capacity() {
        this.word_capacity = ((this.max_word_col+1) * 4);
    },

};

SortingManager.init();