import apiRequest from "../apiRequests.js";

export default async function getProducts() {
    const urlParams = new URLSearchParams(location.search);
    const page = urlParams.get('page') || 1;
    const query = urlParams.get('query') || '';

    const request = await apiRequest(`/api/products.json?page=${page}&query=${query}`);

    return `
        <div class="cards">
            ${request.data.map(product => 
`                <div class="card">
                    <h2>${product.name}</h2>
                    <h2>${product.age}</h2>
                </div>`
            ).join("")}
        </div>
    `;
}