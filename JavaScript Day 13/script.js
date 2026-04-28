// console.log("first line");
// console.log("second line");

// // DB call
// setTimeout(() => {
//   console.log("data from database");
// }, 3000);

// console.log("username from database")

// console.log("third line")
// console.log("fourth line")

// function dbCall(callback) {
//   setTimeout(() => {
//     const data = {
//       username: "Jhon",
//     };
//     callback(data);
//   }, 2000);
// }

// function print(data) {
//   console.log(data.username);
// }

// dbCall(print);

// const box = document.querySelector("#box");

// function changeColor(color, callback) {
//   setTimeout(() => {
//     box.style.backgroundColor = color;
//     callback();
//   }, 2000);
// }

// changeColor("red", () => {
//   changeColor("yellow", () => {
//     changeColor("green", () => {
//       changeColor("black");
//     });
//   });
// });

// Imagine: Register → Send Email → Update Database → Send Welcome SMS

// function registerUser(username, callback) {
//   setTimeout(() => {
//     // send to backend
//     console.log("user registered succesffuly");

//     callback();
//   }, 2000);
// }

// function sendVerificationEmail(callback) {
//   setTimeout(() => {
//     console.log("verification email send successfully");
//     callback();
//   }, 1000);
// }

// function updateDatabase(callback) {
//   setTimeout(() => {
//     console.log("database updated");
//     callback();
//   }, 2000);
// }

// function sendWelcomeSMS() {
//   setTimeout(() => {
//     console.log("welcome sms send successfully");
//   }, 1000);
// }

// registerUser("Jhon", () => {
//   sendVerificationEmail(() => {
//     updateDatabase(() => {
//       sendWelcomeSMS();
//     });
//   });
// });

// function saveToDatabase(data, callback) {
//   setTimeout(() => {
//     const dbAvailable = Math.random() < 0.2 ? true : false;

//     if (dbAvailable == true) {
//       console.log(data, "saved successfully");
//       callback();
//     } else {
//       console.log(data, " not saved");
//     }
//   }, 2000);
// }

// saveToDatabase("msg1", () => {
//   saveToDatabase("msg2", () => {
//     saveToDatabase("msg3", () => {
//       saveToDatabase("msg4");
//     });
//   });
// });

// implement using promoises

function saveToDataBase(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const dbAvailable = Math.random() < 0.5 ? true : false;

      if (dbAvailable == true) {
        resolve();
      } else {
        reject();
      }
    }, 2000);
  });
}

saveToDataBase("msg1")
  .then(() => {
    console.log("msg1 send successfully");
    return saveToDataBase("msg2")
  })
  .then(()=>{
    console.log("msg2 send successfully")
    return saveToDataBase("msg3")
  })
  .then(()=>{
    console.log("msg3 send successfully")
  })
  .catch(() => {
    console.log("db not available");
  });
