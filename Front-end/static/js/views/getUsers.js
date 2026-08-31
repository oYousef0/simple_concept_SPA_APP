import api from "../apiRequests.js";

export default async function getUser(params) {
    try {
        const user = await api(`/api/test?query=apple&page=2`);
        console.log(user);
        return `
            <div>
                ${user.message}
            </div>
        `;
    } catch (err) {
        console.error(err);
        return `<h2>Not found user</h2>`;
    }
}