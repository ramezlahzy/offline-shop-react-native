import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import {bannerAdUnit} from '../../config';

const adUnitId = __DEV__ ? TestIds.BANNER : bannerAdUnit;
const Banner = () => {
    return <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.LARGE_BANNER}
        requestOptions={{
            requestNonPersonalizedAdsOnly: true,
        }}
    />;
}
export default Banner;
