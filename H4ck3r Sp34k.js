let hackerSpeak = (str) => {
    return str
        .replaceAll('a', '4')
        .replaceAll('e', '3')
        .replaceAll('i', '1')
        .replaceAll('o', '0')
        .replaceAll('s', '5');
}
console.log(hackerSpeak("javascript is cool"))