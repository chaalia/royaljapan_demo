'use client'
// import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Sitemap from '../components/Sitemap';
import Image from 'next/image';
import Spinner from './Spinner';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';
const baseurl = process.env.NEXT_PUBLIC_API_BASE_URL;
function SubPage({page}) {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(()=>{
        getPageData()
    },[])
    const getPageData = (id)=>{
        setLoading(true);
        setError(false);

        let config = {
            method: 'get',
            url: `${baseurl}/api/get-page-data`,
        };
        axios(config)
            .then(async (response) => {
                let tmp_data = {}
                console.log(response.data)
                response.data.settings.forEach(element => {

                    tmp_data = {...tmp_data, [element.key]:element.value}
                });
                if(page=="specified")
                {
                    setTitle(tmp_data["specified-title"])
                    setContent(tmp_data["specified-description"])
                }
                if(page=="personal"){
                    setTitle(tmp_data["protected-title"])
                    setContent(tmp_data["protected-description"])
                }
                if(page=="privacy"){
                    setTitle(tmp_data["privacy-title"])
                    setContent(tmp_data["privacy-title"])
                }
                setLoading(false);
            })
            .catch((err)=>{
                console.log(err)
                setError(true);
                setLoading(false);
            })
    }

    return (
      <>
        <Header />
        <div className="product">
          <section className="top">
            <div className="top-img">
              <Image
                src="/assets/images/top-img.png"
                alt="Top image"
                width={100}
                height={100}
              />

              <Image
                src="/assets/images/top-img02.png"
                alt="Top image 2"
                width={100}
                height={100}
                className="sp"
              />
            </div>
            <img
              src="/assets/images/logo.svg"
              className="top-logo-img"
              alt=""
            />
            <p className="top-text1">
              ロイヤルジャパン
              <br />
              公式オンラインショッピング
            </p>
            <p className="top-text2">愛の証を超濃厚に、超濃密に</p>
            <p className="top-text3">ふたりだけの夜をもっと愉しむために</p>
          </section>
          {loading ? (
            <Spinner />
          ) : error ? (
            <ErrorState />
          ) : !content || products.length === 0 ? (
            <div className='py-24'>
                <EmptyState
                  title="No pages available"
                  description="There are no pages to display at the moment."
                  noPaddingTop={true}
                  icon={"/assets/images/file-text.svg"}
                />
            </div>
          ) : (
            <section className="list">
              <div className="sub-page-title">{title}</div>
              <div className="contain">
                <div style={{ display: "flex" }}>
                  <p>{content}</p>
                </div>
              </div>
            </section>
          )}
        </div>
        <Sitemap />
      </>
    );
}
export default SubPage;