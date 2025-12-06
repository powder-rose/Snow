const createSnowflake = () => {
    const snowflake = document.createElement("div");
    snowflake.className = "snowflake";
    snowflake.textContent = '❄'

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration = Math.random() * 3 + 7 + "s"
    document.querySelector(".snow").appendChild(snowflake);
    setInterval(() => {
        snowflake.remove()
    }, 10000)
}

setInterval(createSnowflake, 300)