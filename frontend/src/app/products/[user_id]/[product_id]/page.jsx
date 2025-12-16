"use client";
// import { useParams } from 'react-router-dom';
import { useState, useEffect } from "react";
// import { useNavigate } from 'react-router-dom';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sitemap from "@/components/Sitemap";
// import Detail from '../components/Detail';
import axios from "axios";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

const baseurl = process.env.NEXT_PUBLIC_API_BASE_URL;

function ProductDetail({ params }) {
  // const navigate = useNavigate()
  const router = useRouter();
  const { user_id, product_id } = params;
  const [coupon, setCoupon] = useState("");
  const [percent, setPercent] = useState(0);
  const [subtitile, setSubTitle] = useState("");
  const [count, setCount] = useState(10);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!product_id) return;
    getProductData();
  }, [product_id]);

  const getProductData = async () => {
    try {
      setLoading(true);
      setError(false);

      const { data } = await axios.get(`${baseurl}/api/product/${product_id}`);

      setProduct(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (count < 10) {
      setCount(10);
      router.push(`/order/${user_id}/${product_id}/${coupon}?count=10`);
    } else {
      router.push(`/order/${user_id}/${product_id}/${coupon}?count=${count}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow flex items-center justify-center">
          <Spinner />
        </main>

        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow flex items-center justify-center">
          <ErrorState />
        </main>

        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow flex items-center justify-center">
          <EmptyState
            title="Product not found"
            description="This product does not exist or was removed."
          />
        </main>

        <Footer />
      </div>
    );
  }

  const {
    title,
    description,
    image,
    image1,
    image2,
    image3,
    price_sell,
    price_id,
    package: subtitle,
  } = product;

  return (
    <>
      <Header />
      <div className="product">
        <section className="top pc">
          <div className="top-img">
            <img
              src="/assets/images/top-img.png"
              width="100"
              height="100"
              alt=""
            />
            <img
              src="/assets/images/top-img02.png"
              width="100"
              height="100"
              className="sp"
              alt=""
            />
          </div>
          <img src="/assets/images/logo.svg" alt="" />
          <p className="top-text1">
            ロイヤルジャパン
            <br />
            公式オンラインショッピング
          </p>
          <p className="top-text2">愛の証を超濃厚に、超濃密に</p>
          <p className="top-text3">ふたりだけの夜をもっと愉しむために</p>
        </section>
        <section className="detail">
          <div className="contain">
            <div className="wrap">
              <div className="detail-left">
                <div className="detail-main">
                  {image && <img src={image} alt="" />}
                </div>
                <div className="detail-subimage">
                  <div className="detail-subimage-thumb">
                    {image1 && <img src={image1} alt="" />}
                  </div>
                  <div className="detail-subimage-thumb">
                    {image2 && <img src={image2} alt="" />}
                  </div>
                  <div className="detail-subimage-thumb">
                    {image3 && <img src={image3} alt="" />}
                  </div>
                </div>
              </div>
              <div className="detail-right">
                <div className="detail-title">{title}</div>
                <div className="detail-package">{subtitile}</div>
                <p className="detail-text pc">{description}</p>
                <div className="detail-count-sp">
                  <div className="detail-cost">
                    <div className="detail-count">
                      <div style={{ color: "#8F121A", fontSize: "20px" }}>
                        数量{" "}
                        <span
                          style={{
                            color: "red",
                            fontSize: "16px",
                            marginLeft: "10px",
                          }}
                        >
                          ※最低10個〜
                        </span>
                      </div>
                      <div className="count-input">
                        <select
                          value={count}
                          onChange={(e) => {
                            setCount(e.target.value);
                          }}
                        >
                          <option value={10}> 10 </option>
                          <option value={15}> 15 </option>
                          <option value={20}> 20 </option>
                          <option value={25}> 25 </option>
                          <option value={30}> 30 </option>
                        </select>
                      </div>
                    </div>
                    <div className="detail-price">
                      <p>特別限定価格</p>
                      {percent !== 0 && (
                        <p className="original">
                          {parseInt(price_sell * count)
                            .toLocaleString("en-US")
                            .toString()}
                          円 <span>(税込)</span>
                        </p>
                      )}
                      <p>
                        {(
                          parseInt(price_sell - (price_sell * percent) / 100) *
                          count
                        )
                          .toLocaleString("en-US")
                          .toString()}
                        円 <span>(税込)</span>
                      </p>
                    </div>
                  </div>
                  <a onClick={handleSubmit} className="sp">
                    今すぐ購入する
                  </a>
                </div>
              </div>
            </div>
            <div className="form-input">
              <div className="label">紹介コード</div>
              <div className="input">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  type="text"
                  name="address"
                  placeholder="XXXXXXXXX"
                />
              </div>
            </div>
            <a onClick={handleSubmit} className="site-link pc">
              <p>購入する</p>
              <span></span>
            </a>
            <p className="detail-text sp">{description}</p>
          </div>
        </section>
      </div>
      <Footer />
      <Sitemap />
    </>
  );
}
export default ProductDetail;
