import { useEffect, useState } from "react";

/* =========================================
   LIVE SENSOR DATA HOOK
========================================= */

function useLiveData(initialValue, min, max) {

  /* =======================================
     STATE
  ======================================= */

  const [value, setValue] =
    useState(initialValue);

  /* =======================================
     LIVE UPDATE
  ======================================= */

  useEffect(() => {

    const interval = setInterval(() => {

      const randomValue = (

        Math.random() * (max - min) + min

      ).toFixed(1);

      setValue(randomValue);

    }, 2500);

    return () => clearInterval(interval);

  }, [min, max]);

  return value;
}

export default useLiveData;