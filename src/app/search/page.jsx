"use client";
import React from "react";
import { Suspense } from "react";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { LoaderThree } from "@/components/ui/loader";
import Footer from "@/components/ui/footer";
export const dynamic = "force-dynamic";

function SearchContent() {
    console.log("SearchPage component is rendering...");

    const searchParams = useSearchParams()
    const query = searchParams.get("q")

    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
      if (!query) return;

      const fetchResults = async () => {
        setLoading(true)
        try {
            const res = await fetch("/api/search", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ query: query })
            })
            const data = await res.json()
            setResults(data.results)
        }
        catch (error) {
            console.error("Error fetching search results:", error)
        }
        finally {
            setLoading(false)
        }
      }
      fetchResults()
    }, [query])
    return(
        <>
        <div className="fixed top-0 left-0 z-10 h-16 w-full bg-gradient-to-b from-black/70 to-transparent backdrop-blur-md border-b border-white/10 flex justify-between">
            <div className="mx-auto flex justify-center space-x-2 h-full max-w-7xl items-center px-4">
                <Link href="/" className="flex items-center gap-2">
                  <img src="/favicon.ico" className="h-6 w-6" alt="Braces.ai"/>
                  <span className="text-2xl font-bold text-white">Braces.ai</span>
                </Link>
            </div>
            <div className="flex items-center space-x-5 absolute top-4 right-5">
                <img src="/github-mark-white.svg" alt="" className="w-7 h-7 cursor-pointer" onClick={() => window.open("https://github.com/nikhil-chourasia/Braces.ai", "_blank")}/>
                <button className="text-[#010B13] bg-white border-white border-1 px-4 py-1 rounded-md cursor-pointer hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-0.5 focus:ring-whtie focus:bg-[#010B13] focus:text-white" onClick={() => window.history.back()}>
                    Back
                </button>
            </div>
        </div>
        {loading ? (
            <div className="flex w-full h-[50vh] items-center justify-center flex-col px-4 mt-64">
                <LoaderThree className="scale-500" />
                <div className="mt-16 text-lg text-white bg-gray-900 p-4 rounded-md px-8 py-2">
                    <p>Loading...</p>
                </div>
            </div>
        ) : results && results.length > 0 ? (
            <>
            <TracingBeam className="flex w-full flex-col justify-center px-4 mt-16">
                <div className="text-lg text-white">
                    {results.map((result, index) => {
                        switch (result.type) {
                            case "heading1":
                                return <h1 key={index} className="text-3xl font-bold my-4">{result.content}</h1>;
                            case "heading2":
                                return <h2 key={index} className="text-2xl font-semibold my-3">{result.content}</h2>;
                            case "paragraph":
                                return <p key={index} className="my-2">{result.content}</p>;
                            case "code":
                                return <pre key={index} className="bg-gray-800 p-4 rounded-md my-2 text-sm whitespace-pre-wrap break-words"><code className="whitespace-pre-wrap break-words">{result.content}</code></pre>;
                            case "list":
                                return (
                                    <ul key={index} className="ml-4 my-1">
                                        {result.content.split('\n').map((item, itemIndex) => (
                                            <li key={itemIndex} className="my-1 list-disc">{item}</li>
                                        ))}
                                    </ul>
                                );
                            case "references":
                                return result.references && result.references.length > 0 ? (
                                    <div key={index} className="mt-8">
                                        <h3 className="text-xl font-bold">References</h3>
                                        <ul className="list-disc ml-5">
                                            {result.references.map((ref, refIndex) => (
                                                <li key={refIndex}><a href={ref} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">{ref}</a></li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : null;
                            default:
                                return <p key={index}>{result.content}</p>;
                        }
                    })}
                </div> 
            </TracingBeam>
            <Footer />
            </>
        ) : (
            <div className="flex w-full flex-col justify-center items-center h-[80vh] px-4 mt-16">
                <div className="text-lg text-white bg-gray-900 p-4 rounded-md px-8 py-2">
                    <p>No results found :(</p>
                </div>
            </div>
        )}
        </>
    )
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="flex w-full h-screen items-center flex-col px-4 mt-64"><LoaderThree /></div>}>
            <SearchContent />
        </Suspense>
    );
}