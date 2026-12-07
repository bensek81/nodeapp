2652

Tue Oct 12 2021 10:58:04 GMT+0100 (GMT+01:00)

 oracle apex prevent initial load

-- 1. Put a HIDDEN field P1_IS_LOADED in the region  -- 2. Requesting datas in region becomes: SELECT /* your columns */   FROM /* your tables */ WHERE 1 = 1    AND nvl(:P1_IS_LOADED, 'N') = 'Y'     -- 3. At page level: >> Post-Rendering > After Regions > Computation > add one computation with:  	Computation: Static Value: Y

