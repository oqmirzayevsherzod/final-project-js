export default {
    extends: ["stylelint-config-standard-scss"],
    rules: {
        "selector-class-pattern": [
            "^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z][a-z0-9]*(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$",
            { message: "Class names must follow BEM (block__element--modifier)" },
        ],
    },
};