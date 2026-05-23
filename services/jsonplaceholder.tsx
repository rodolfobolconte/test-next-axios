import axios from "axios";

axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";
axios.defaults.headers["Authorization"] =
    "BEARER eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30";

// axios.interceptors.request.use(function (config) {
//     config.headers.Authorization2 =
//         "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30";
//     console.log(config);
//     return config;
// });

axios.interceptors.response.use(
    function (response) {
        console.log("success");
        return response;
    },
    function (error) {
        console.log(error.response);
    },
);

export const get = async () => {
    const config = {
        params: {
            _limit: 5,
        },
    };

    const response = await axios.get(
        // "posts?_limit=5",
        "posts",
        config,
    );

    return response;
};

export const post = async () => {
    const data = {
        title: "title_test",
        body: "body_test",
        userId: 1,
    };

    const response = await axios.post("posts", data);

    return response;
};

export const put = async () => {
    const data = {
        title: "title_test_2",
        body: "body_test_2",
        userId: 2,
        id: 1,
    };

    const response = await axios.put("posts/1", data);

    return response;
};

export const patch = async () => {
    const data = {
        title: "title_test_3",
        id: 1,
    };

    const response = await axios.patch("posts/1", data);

    return response;
};

export const del = async () => {
    const response = await axios.delete("posts/1");

    return response;
};

export const multiple = async () => {
    const data = {
        title: "title_test",
        body: "body_test",
        userId: 1,
    };

    const response = await Promise.all([
        axios.get("posts?_limit=1"),
        axios.get("users?_limit=1"),

        axios.post("posts", data),
        axios.put("posts/1", data),
    ]);

    return response;
};

export const transform = async () => {
    const config = {
        params: {
            _limit: 1,
        },
        transformResponse: [
            function (data: any) {
                return JSON.parse(data).map((element: any) => {
                    element.body = element.body.toUpperCase();
                    return element.body;
                });
            },
        ],
    };

    const response = await axios.get("posts", config);

    return response;
};

export const errorHandling = async () => {
    await axios
        .get("postsa")
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.log(error);
        });
};

// para funcionar precisa o bloco do "axios.interceptors.request.use"
export const cancel = async () => {
    const controller = new AbortController();

    const config = {
        params: {
            _limit: 5,
        },
        signal: controller.signal,
    };

    const response = axios.get("posts", config).catch((error) => {
        console.log(error.message);
    });

    controller.abort();

    console.log(response);
};
