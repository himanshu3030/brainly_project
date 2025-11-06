export function random(len) {
    let options = "qwertyuiopasdfghjklzxcvbnm";
    let hash = "";
    for (let i = 0; i < len; i++) {
        hash += options[Math.floor(Math.random() * len)];
    }
    return hash;
}
//# sourceMappingURL=utilities.js.map