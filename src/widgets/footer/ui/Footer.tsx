import { memo } from "react";
import { useTranslation } from "react-i18next";
import { IoDocumentTextOutline } from "react-icons/io5";
import { RiAdvertisementFill } from "react-icons/ri";
import {
  FaQuestionCircle,
  FaInstagram,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";
import {
  MdContactPhone,
  MdOutlineLocalMovies,
  MdTheaters,
} from "react-icons/md";
import { TbMicrophone2 } from "react-icons/tb";
import { GiBasketballBall } from "react-icons/gi";

import playmarket from "@/shared/assets/play.png";
import footerlogo from "@/shared/assets/logo.svg";
import appstore from "@/shared/assets/appstore.svg";

export const Footer = memo(() => {
  const { t } = useTranslation();

  return (
    <footer className="text-gray-300 py-10 bg-black dark:bg-black">
      <div className="container mx-auto rounded-xl px-6 py-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 bg-[#111111]">
        <div className="space-y-4">
          <img src={footerlogo} alt="footer logo" className="w-24" />
          <div className="flex flex-col gap-3">
            <img
              src={playmarket}
              alt="Google Play"
              className="w-36 cursor-pointer hover:opacity-80 transition"
            />
            <img
              src={appstore}
              alt="App Store"
              className="w-36 cursor-pointer hover:opacity-80 transition"
            />
          </div>
        </div>

        <div>
          <h3 className="text-red-500 font-semibold mb-4">
            {t("footer.about.title")}
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <IoDocumentTextOutline />
              {t("footer.about.publicOffer")}
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <RiAdvertisementFill />
              {t("footer.about.advertising")}
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <FaQuestionCircle />
              {t("footer.about.faq")}
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <MdContactPhone />
              {t("footer.about.contacts")}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-red-500 font-semibold mb-4">
            {t("footer.categories.title")}
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <MdOutlineLocalMovies />
              {t("footer.categories.movies")}
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <MdTheaters />
              {t("footer.categories.theater")}
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <TbMicrophone2 />
              {t("footer.categories.concerts")}
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-red-500">
              <GiBasketballBall />
              {t("footer.categories.sports")}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-red-500 font-semibold mb-4">
            {t("footer.contact.title")}
          </h3>
          <p className="text-red-500 font-semibold mb-4">
            {t("footer.contact.phone")}
          </p>
          <h3 className="text-red-500 font-semibold mb-3">
            {t("footer.contact.follow")}
          </h3>
          <div className="flex space-x-4 text-2xl text-red-500">
            <a href="#" className="hover:text-red-400">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-red-400">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-red-400">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});
