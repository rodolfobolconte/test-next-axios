import axios from "axios";

const myDummy = axios.create({
    baseURL: "https://api.mydummyapi.com",
    headers: {
        Authorization: "bearer MYDUMMY9n87f6b98374r6v98q73469r8q7b9fd8w7e9fq8wbfb9bwebfqw7ef"
    }
});

export const myDummyGet = async () => {
    const response = await myDummy.get("posts");

    return response;
}