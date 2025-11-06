export function random(len: number): string{
    let options = "qwertyuiopasdfghjklzxcvbnm";
    let hash = "";
    for(let i = 0; i < len; i++){
        hash += options[Math.floor(Math.random() * len)]
    }
    return hash
}