// @ts-ignore
"use client";

import "prismjs/plugins/line-numbers/prism-line-numbers.css";
import { useEffect, useState } from "react";
import {
    // get,
    // post,
    // put,
    // patch,
    // del,
    // multiple,
    // transform,
    // errorHandling,
    // cancel,
} from "../services/jsonplaceholder";
// import { myDummyGet } from "../services/anotherAPI";

export const generateData = (response: any) => {
    if (response == null) {
        return <></>;
    }

    if (!(response instanceof Array)) {
        return (
            <>
                <h1 className="font-bold text-2xl">
                    Status: {response.status}
                </h1>
                <br />
                <h1 className="font-bold text-2xl">Headers:</h1>
                <p className="font-medium">{response.headers}</p>
                <br />
                <h1 className="font-bold text-2xl">Data:</h1>
                <pre
                    className="font-bold"
                    style={{
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                    }}
                >
                    {JSON.stringify(response.data, null, 2)}
                </pre>
                <br />
                <h1 className="font-bold text-2xl">Config:</h1>
                <pre
                    className="font-bold"
                    style={{
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                    }}
                >
                    {JSON.stringify(response.config, null, 2)}
                </pre>
            </>
        );
    } else if (response instanceof Array) {
        return (
            <>
                {response.map((element, key) => (
                    <div key={key}>
                        <h1 className="font-bold text-2xl">
                            Status: {element.status}
                        </h1>
                        <br />
                        <h1 className="font-bold text-2xl">Headers:</h1>
                        <p className="font-medium">{element.headers}</p>
                        <br />
                        <h1 className="font-bold text-2xl">Data:</h1>
                        <pre
                            className="font-bold"
                            style={{
                                whiteSpace: "pre-wrap",
                                wordBreak: "break-word",
                            }}
                        >
                            {JSON.stringify(element.data, null, 2)}
                        </pre>
                        <br />
                        <h1 className="font-bold text-2xl">Config:</h1>
                        <pre
                            className="font-bold"
                            style={{
                                whiteSpace: "pre-wrap",
                                wordBreak: "break-word",
                            }}
                        >
                            {JSON.stringify(element.config, null, 2)}
                        </pre>
                        <br />
                        <hr />
                        <br />
                    </div>
                ))}
            </>
        );
    }
};

export default function Home() {
    const [response, setResponse] = useState<any>(null);

    const cleanResponse = () => {
        setResponse(null);
    };

    // const b_get = async () => {
    //     const data = await get();

    //     setResponse(data);
    // };

    // const b_post = async () => {
    //     const data = await post();

    //     setResponse(data);
    // };

    // const b_put = async () => {
    //     const data = await put();

    //     setResponse(data);
    // };

    // const b_patch = async () => {
    //     const data = await patch();

    //     setResponse(data);
    // };

    // const b_del = async () => {
    //     const data = await del();

    //     setResponse(data);
    // };

    // const b_multiple = async () => {
    //     const data = await multiple();

    //     setResponse(data);
    // };

    // const b_transform = async () => {
    //     const data = await transform();

    //     setResponse(data);
    // };

    // const b_errorHandling = async () => {
    //     const data = await errorHandling();

    //     setResponse(data);
    // };

    // const b_cancel = async () => {
    //     const data = await cancel();

    //     setResponse(data);
    // };

    // const b_dummy_get = async () => {
    //     const data = await myDummyGet();

    //     setResponse(data);
    // };

    return (
        <div className="flex flex-col h-screen bg-gray-900 text-gray-300">
            <header className="border-b border-gray-800">
                <div className="container p-4 mx-auto text-center">
                    <h1 className="font-medium text-xl">Test Next-Axios</h1>
                </div>
            </header>

            <section className="border-b border-gray-800">
                <div className="container p-4 mx-auto flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        <button
                            id="get"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded text-purple-700 bg-purple-100 hover:bg-purple-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                            // onClick={b_get}
                        >
                            GET
                        </button>

                        <button
                            id="get"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded text-purple-700 bg-purple-100 hover:bg-purple-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                            // onClick={b_dummy_get}
                        >
                            GET MY DUMMY
                        </button>

                        <button
                            id="post"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                            // onClick={b_post}
                        >
                            POST
                        </button>

                        <button
                            id="put"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            // onClick={b_put}
                        >
                            PUT
                        </button>

                        <button
                            id="patch"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded text-yellow-700 bg-yellow-100 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                            // onClick={b_patch}
                        >
                            PATCH
                        </button>

                        <button
                            id="delete"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            // onClick={b_del}
                        >
                            DELETE
                        </button>

                        <button
                            id="multiple"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-gray-700 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-500 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            // onClick={b_multiple}
                        >
                            Múltiplos
                        </button>

                        <button
                            id="transform"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-gray-700 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-500 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            // onClick={b_transform}
                        >
                            Transform
                        </button>

                        <button
                            id="error"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-gray-700 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-500 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            // onClick={b_errorHandling}
                        >
                            Error handling
                        </button>

                        <button
                            id="cancel"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-gray-700 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-500 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            // onClick={b_cancel}
                        >
                            Cancel
                        </button>
                    </div>

                    <div>
                        <button
                            id="clear"
                            type="button"
                            className="inline-flex items-center px-3 py-2 border border-gray-700 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-500 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            // onClick={cleanResponse}
                        >
                            Limpar
                        </button>
                    </div>
                </div>
            </section>

            <main className="container p-4 mx-auto">
                {generateData(response)}
            </main>
        </div>
    );
}
