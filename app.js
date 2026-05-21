console.log(fetch("https://jsonplaceholder.typicode.com/users/1"))

// const emailRef = document.querySelector(".email");


// HOW TO FETCH THE DATA FROM an API

// 1. Then -- must fetch it from the backend and then unlock the promise and make it compatible with the front end.
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        return response.json();
})
    .then((data) => {
        console.log(data);
        emailRef.innerHTML = data.email
    });

// 2. Async/Await -- DAVID'S PREFERENCE!! -- best practice in most cases
async function main() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1")
    const data = await response.json()
    console.log(data)
    emailRef.innerHTML = data.email
}

main();

/**
 * 1. Create a function called `getVideo`
 * 2. Accept a parameter called `subscriptionStatus`
 * 3. Return a new Promise inside of the function that:
 *          -if "VIP" resolve("show video")
 *          -if "FREE" resolve("show trailer")
 *          -otherwise reject("no video")
 * 4. console.log the result of the getVideo() in main()
 */

function getVideo(subscriptionStatus) {
    return new Promise((resolve, reject) => {
        if (subscriptionStatus === "VIP") {
          resolve("show video")  
        }
        else if (subscriptionStatus === "FREE") {
            resolve("show trailer")
        }
        else {
            reject("no video")
        }
    })
}

async function main() {
    const status = await getSubscriptionStatus();
    statusRef.innerHTML = status;
    try {
      console.log(await getVideo(status))  
    }
    catch (e) {
        console.log(e)
        videoRef.innerHTML = e;
    }  
}

main();

