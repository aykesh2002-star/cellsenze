
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";

const PhoneActivityContext = createContext(null);

export function PhoneActivityProvider({ children }) {
  const { user } = useAuth();

  const [favorites, setFavorites] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH USER PHONE ACTIVITY
  const fetchActivity = useCallback(async () => {
    if (!user) {
      setFavorites([]);
      setRecentlyViewed([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const [favoritesResult, recentResult] = await Promise.all([
        supabase
          .from("favorite_phones")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false }),

        supabase
          .from("recently_viewed")
          .select("*")
          .eq("user_id", user.id)
          .order("viewed_at", { ascending: false }),
      ]);

      if (favoritesResult.error) throw favoritesResult.error;
      if (recentResult.error) throw recentResult.error;

      setFavorites(
        favoritesResult.data.map((item) => ({
          ...item.phone_data,
          id: item.phone_id,
          name: item.phone_name,
          brand: item.phone_brand,
          image: item.phone_image,
        }))
      );

      setRecentlyViewed(
        recentResult.data.map((item) => ({
          ...item.phone_data,
          id: item.phone_id,
          name: item.phone_name,
          brand: item.phone_brand,
          image: item.phone_image,
        }))
      );
    } catch (error) {
      console.error("Phone activity error:", error.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // ADD TO FAVORITES
  const addFavorite = async (phone) => {
    if (!user) throw new Error("Please log in to save phones.");

    const phoneId = String(phone.id);

    const { error } = await supabase
      .from("favorite_phones")
      .upsert(
        {
          user_id: user.id,
          phone_id: phoneId,
          phone_name: phone.name,
          phone_brand: phone.brand || "",
          phone_image:
            phone.image || phone.image_url || phone.main_image || "",
          phone_data: phone,
        },
        { onConflict: "user_id,phone_id" }
      );

    if (error) throw error;

    await fetchActivity();
  };

  // REMOVE FROM FAVORITES
  const removeFavorite = async (phoneId) => {
    if (!user) throw new Error("Please log in first.");

    const { error } = await supabase
      .from("favorite_phones")
      .delete()
      .eq("user_id", user.id)
      .eq("phone_id", String(phoneId));

    if (error) throw error;

    setFavorites((prev) =>
      prev.filter((phone) => String(phone.id) !== String(phoneId))
    );
  };

  // CHECK IF PHONE IS FAVORITED
  const isFavorite = (phoneId) => {
    return favorites.some(
      (phone) => String(phone.id) === String(phoneId)
    );
  };


// TOGGLE FAVORITE
const toggleFavorite = async (phone) => {
  if (!user) {
    throw new Error("Please log in to save phones.");
  }

  const alreadyFavorite = isFavorite(phone.id);

  if (alreadyFavorite) {
    await removeFavorite(phone.id);
  } else {
    await addFavorite(phone);
  }
};


  // ADD TO RECENTLY VIEWED
  const addRecentlyViewed = async (phone) => {
    if (!user) return;

    const { error } = await supabase
      .from("recently_viewed")
      .upsert(
        {
          user_id: user.id,
          phone_id: String(phone.id),
          phone_name: phone.name,
          phone_brand: phone.brand || "",
          phone_image:
            phone.image || phone.image_url || phone.main_image || "",
          phone_data: phone,
          viewed_at: new Date().toISOString(),
        },
        { onConflict: "user_id,phone_id" }
      );

    if (error) {
      console.error("Recently viewed error:", error.message);
      return;
    }

    await fetchActivity();
  };

  // REFRESH WHEN USER CHANGES
  useEffect(() => {
    fetchActivity();
  }, [fetchActivity]);

 const value = {
  favorites,
  recentlyViewed,
  loading,
  addFavorite,
  removeFavorite,
  toggleFavorite,
  isFavorite,
  addRecentlyViewed,
  refreshActivity: fetchActivity,
};

  return (
    <PhoneActivityContext.Provider value={value}>
      {children}
    </PhoneActivityContext.Provider>
  );
}

export function usePhoneActivity() {
  const context = useContext(PhoneActivityContext);

  if (!context) {
    throw new Error(
      "usePhoneActivity must be used inside PhoneActivityProvider"
    );
  }

  return context;
}
