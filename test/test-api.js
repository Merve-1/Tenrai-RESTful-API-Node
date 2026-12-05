const url = "https://api.tenrai.org/v1/anime/1";

try {
    const start = Date.now();

    const response = await fetch(url);

    console.log("Status:", response.status);

    const result = await response.json();

    console.log("Anime:", result.data.title);
    console.log("Duration:", Date.now() - start, "ms");

} catch (error) {
    console.error("Error:", error.message);
    console.error("Cause:", error.cause);
}