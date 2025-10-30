// JavaScript code can be added here
            document.addEventListener('DOMContentLoaded', function() {
                const paragraph = document.getElementById('paraJS')
                const buttonClick = document.getElementById('clickEffect')
                buttonClick.addEventListener('click', function() {
                    paragraph.innerHTML = "The content has been changed by clicking the button!"
                    // create a new div element // gives the element a class
                    // it follows the class styles
                    const newDiv = document.createElement('div')
                    newDiv.setAttribute("class","center-box")
                    const image = document.createElement('img')
                    image.src ="assets/Screenshot (2).png"
                    image.alt = "my local image"
                    // add image to the div
                    newDiv.appendChild(image)
                    // append div to main content
                    document.getElementById('mainContent').appendChild(newDiv)
                    buttonClick.disabled = true; // disable button after click
                })
            })
            // here form capture
                        const contactUs = document.getElementById("contactForm")
                        contactUs.addEventListener('submit', function(event) {
                            event.preventDefault() // Prevent the default form submission
                            // Pickin values from input
                            const email = document.getElementById("email").value
                            const phone = document.getElementById("phone").value
                            const fname = document.getElementById("fname").value
            
                            const msg ="The person " + fname + " email is " + email + " and phone number is " + phone + " has sent a message."
                            // alert message
                            const msgdiv = document.createElement("p")
                            msgdiv.innerHTML = msg
                            document.getElementById("footer").appendChild(msgdiv)
                        })
        