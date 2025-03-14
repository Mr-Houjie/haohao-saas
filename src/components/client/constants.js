export const genderConst = {
    options: [
        {
            label: "先生",
            value: "0"
        },
        {
            label: "女士",
            value: "1"
        }
    ],
    get: function (value) {
        if (!value) {
            return "";
        }
        let option = this.options.find(option => option.value === value);
        return option ? option.label : "";
    }
}

