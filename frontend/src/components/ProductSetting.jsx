"use client";

import { useState, useEffect } from "react";
import axios from "axios";
const baseurl = process.env.NEXT_PUBLIC_API_BASE_URL;

function ProductSetting(props) {
  const [products, setProducts] = useState(
    props.products.map((p) => ({ ...p, errors: {} }))
  );

  useEffect(() => {
    setProducts(props.products.map((p) => ({ ...p, errors: {} })));
  }, [props]);

  const handleUpdate = (key, id) => {
    const inputEl = document.getElementById(`${key}-${id}`);
    const value = inputEl.value;

    // Validation
    let error = "";
    if (!value || value.trim() === "") error = "Please enter a value.";
    if (!isNaN(value) && Number(value) < 0)
      error = "Negative values are not allowed.";

    if (error) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, errors: { ...p.errors, [key]: error } } : p
        )
      );
      return;
    } else {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, errors: { ...p.errors, [key]: "" } } : p
        )
      );
    }

    // Submit update
    var userData = JSON.parse(localStorage.getItem("userData")) || null;
    var token = userData.token;
    let data = JSON.stringify({ price_id: id, updatedata: value });
    let config = {
      method: "post",
      url: `${baseurl}/api/update-${key}`,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      data: data,
    };
    axios(config).catch((err) => {});
  };

  const handleClickImage = (key, id) => {
    let fileInput = document.getElementById(`${key}-${id}`);
    fileInput.click();
  };

  const handleChangeImage = (key, id) => {
    let fileInput = document.getElementById(`${key}-${id}`);
    const files = fileInput.files;

    let error = "";
    if (!files || files.length === 0) {
      error = "Please select an image."; 
    } else if (!files[0].type.startsWith("image/")) {
      error = "Please select a valid image file."; 
    }

    if (error) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, errors: { ...p.errors, [key]: error } } : p
        )
      );
      return;
    } else {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                errors: { ...p.errors, [key]: "" },
                [key]: URL.createObjectURL(files[0]),
              }
            : p
        )
      );
    }
  };

  const handleUpload = (key, id) => {
    const fileInput = document.getElementById(`${key}-${id}`);
    const files = fileInput.files;

    // Check if file exists before uploading
    if (!files || files.length === 0) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                errors: {
                  ...p.errors,
                  [key]: "Please select an image to upload.",
                },
              }
            : p
        )
      );
      return;
    }

    const fd = new FormData();
    fd.append("img", files[0]);
    fd.append("key", key);
    fd.append("price_id", id);

    var userData = JSON.parse(localStorage.getItem("userData")) || null;
    var token = userData.token;

    let config = {
      method: "post",
      url: `${baseurl}/api/update-image`,
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: "Bearer " + token,
      },
      data: fd,
    };

    axios(config)
      .then(() => {
        // Clear image error after successful upload
        setProducts((prev) =>
          prev.map((p) =>
            p.id === id ? { ...p, errors: { ...p.errors, [key]: "" } } : p
          )
        );
      })
      .catch((error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("userData");
          window.location.assign("/");
        }
      });
  };

  return (
    <div className="container">
      <div className="title">
        <p>サイトに並んでいる商品の編集が可能です。</p>
      </div>
      <div className="card">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <div className="product-card-title">
              <input
                type="text"
                placeholder="商品A：ロイヤルミント（10缶入り）"
                id={`title-${item.id}`}
                defaultValue={item.title}
              />
              <a
                className="product-card-change"
                onClick={() => handleUpdate("title", item.id)}
              >
                タイトルを変更
              </a>
              {item.errors.title && (
                <p className="error-text">{item.errors.title}</p>
              )}
            </div>

            <div className="product-card-title">
              <input
                type="text"
                placeholder="Royal Mints 10 package"
                id={`subtitle-${item.id}`}
                defaultValue={item.package}
              />
              <a
                className="product-card-change"
                onClick={() => handleUpdate("subtitle", item.id)}
              >
                サブタイトルを変更
              </a>
              {item.errors.subtitle && (
                <p className="error-text">{item.errors.subtitle}</p>
              )}
            </div>

            <div className="product-card-images">
              {["image", "image1", "image2", "image3"].map((imgKey, idx) => (
                <div className="product-card-images-item" key={idx}>
                  <div
                    className="product-card-images-item-thumb"
                    onClick={() => handleClickImage(imgKey, item.id)}
                  >
                    <img src={item[imgKey]} alt="" />
                  </div>
                  <input
                    type="file"
                    id={`${imgKey}-${item.id}`}
                    accept="image/*"
                    hidden
                    onChange={() => handleChangeImage(imgKey, item.id)}
                  />
                  <div className="product-card-images-item-title">
                    {["メイン画像", "サブ画像2", "サブ画像3", "サブ画像4"][idx]}
                  </div>
                  <a
                    className="product-card-change"
                    onClick={() => handleUpload(imgKey, item.id)}
                  >
                    写真をアップロード
                  </a>
                  {item.errors[imgKey] && (
                    <p className="error-text">{item.errors[imgKey]}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="product-card-details">
              <textarea
                id={`description-${item.id}`}
                defaultValue={item.description}
              ></textarea>
              <a
                className="product-card-change"
                onClick={() => handleUpdate("description", item.id)}
              >
                商品説明を変更
              </a>
              {item.errors.description && (
                <p className="error-text">{item.errors.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <a href="#home" className="back-top">
        ▲ 上に戻る
      </a>
    </div>
  );
}

export default ProductSetting;
