import { codedMessage } from "./codedMessage.js";

/*
codedMessage.js holds a coded message (well, the name makes it obvious, huh?).

**Task**
- Decode the message!

key.md will help!

**Stretch Goal**
No stretch goal for the final day. Just stretch your legs!
*/

function decodeMessage(array) {
  const message = array
    .map((char) => {
      let baseTen = parseInt(char, 2);
      if (baseTen < 37) {
        baseTen += 86;
      } else {
        baseTen -= 10;
      }
      return String.fromCharCode(baseTen);
    })
    .join("");
  return message;
}

const message = decodeMessage(codedMessage);

console.log(message);
