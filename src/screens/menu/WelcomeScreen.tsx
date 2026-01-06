import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    Platform,
    ScrollView,
    ImageBackground,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomText } from '../../components/common';
import { COLORS, GLOWS, TYPOGRAPHY } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const { height: screenHeight } = Dimensions.get('screen');

const PROMOS = [
    {
        id: '1',
        title: 'Sushi Week',
        desc: 'Selected rolls at 50% off!',
        icon: 'fish',
        color: '#4ECCFF',
    },
    {
        id: '2',
        title: 'Hibachi Night',
        desc: 'Tuesday 2-for-1 Specials',
        icon: 'flame',
        color: '#FF6B35',
    },
    {
        id: '3',
        title: 'Sake Hour',
        desc: 'Happy Hour drinks daily',
        icon: 'wine',
        color: '#FFD700',
    },
];

const WelcomeScreen = ({ navigation }: any) => {
    const { t } = useTranslation();
    const [imageLoaded, setImageLoaded] = useState(false);
    const insets = useSafeAreaInsets();

    const renderPromoCard = (item: typeof PROMOS[0]) => (
        <BlurView key={item.id} intensity={30} tint="dark" style={styles.promoCard}>
            <View style={[styles.promoIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon as any} size={24} color={item.color} />
            </View>
            <CustomText style={styles.promoTitle}>{item.title}</CustomText>
            <CustomText style={styles.promoDesc}>{item.desc}</CustomText>
            <TouchableOpacity style={styles.promoAction}>
                <CustomText style={[styles.promoLink, { color: item.color }]}>{t('welcome.claim_offer', 'Claim Offer')}</CustomText>
                <Ionicons name="chevron-forward" size={14} color={item.color} />
            </TouchableOpacity>
        </BlurView>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Persistent Background to ensure it's ALWAYS there */}
            <View style={StyleSheet.absoluteFill}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=80' }}
                    style={styles.absoluteImage}
                    onLoad={() => {
                        console.log('Background Image Load Success');
                        setImageLoaded(true);
                    }}
                    onError={(e) => {
                        console.log('Background Image Load Error:', e.nativeEvent.error);
                        // No changes here, just keeping the error log
                    }}
                />
                {!imageLoaded && <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000' }]} />}
                <LinearGradient
                    colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)', '#000000']}
                    locations={[0, 0.2, 0.5, 0.8, 1]}
                    style={StyleSheet.absoluteFill}
                />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                    styles.scrollContent,
                    { paddingTop: Math.max(insets.top, 20) + 20 }
                ]}
            >
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <View style={styles.heroContent}>
                        <Animated.View
                            entering={FadeInUp.delay(200).duration(800)}
                            style={styles.badgeContainer}
                        >
                            <BlurView intensity={20} tint="light" style={styles.promoBadge}>
                                <Ionicons name="star" size={14} color="#FFD700" />
                                <CustomText style={styles.promoBadgeText}>{t('welcome.best_in_town')}</CustomText>
                            </BlurView>
                        </Animated.View>

                        <Animated.View
                            entering={FadeInDown.delay(400).duration(800)}
                            style={styles.brandContainer}
                        >
                            <CustomText style={styles.brandNameYasumi}>{t('welcome.title_yasumi')}</CustomText>
                            <CustomText style={styles.brandNameHouse}>{t('welcome.title_house')}</CustomText>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.delay(600).duration(800)}>
                            <CustomText style={styles.tagline}>
                                {t('welcome.tagline')}
                            </CustomText>
                        </Animated.View>
                    </View>
                </View>

                {/* Promotions Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <CustomText style={styles.sectionTitle}>{t('welcome.specials')}</CustomText>
                        <TouchableOpacity>
                            <CustomText style={styles.viewAll}>{t('welcome.view_all')}</CustomText>
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.promoList}
                    >
                        {PROMOS.map(renderPromoCard)}
                    </ScrollView>
                </View>

                {/* Events Highlights */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <CustomText style={styles.sectionTitle}>Experience Yasumi</CustomText>
                    </View>
                    <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800' }}
                        style={styles.eventBanner}
                        imageStyle={{ borderRadius: 30 }}
                    >
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.9)']}
                            style={styles.bannerGradient}
                        >
                            <CustomText style={styles.bannerTitle}>{t('welcome.live_shows')}</CustomText>
                            <CustomText style={styles.bannerSubtitle}>{t('welcome.live_shows_desc')}</CustomText>
                        </LinearGradient>
                    </ImageBackground>
                </View>

                {/* Happy Hour Block */}
                <View style={styles.section}>
                    <BlurView intensity={30} tint="dark" style={styles.happyHourCard}>
                        <View style={styles.happyHourInfo}>
                            <CustomText style={styles.happyHourTitle}>{t('welcome.happy_hour')}</CustomText>
                            <CustomText style={styles.happyHourTime}>{t('welcome.happy_hour_time')}</CustomText>
                            <CustomText style={styles.happyHourDesc}>{t('welcome.happy_hour_desc')}</CustomText>
                        </View>
                        <View style={styles.happyHourIcon}>
                            <Ionicons name="wine" size={40} color="#FFD700" />
                        </View>
                    </BlurView>
                </View>

                {/* Spacer for bottom button */}
                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Sticky Floating CTA */}
            <BlurView intensity={Platform.OS === 'ios' ? 40 : 0} tint="dark" style={styles.footer}>
                {Platform.OS === 'android' && <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,10,10,0.9)' }]} />}
                <TouchableOpacity
                    style={[styles.mainBtn, GLOWS.primary]}
                    onPress={() => navigation.navigate('Home')}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#FF8C61', '#FF6B35']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.buttonGradient}
                    >
                        <CustomText style={styles.btnText}>{t('welcome.start')}</CustomText>
                        <Ionicons name="chevron-forward" size={20} color="#000" />
                    </LinearGradient>
                </TouchableOpacity>
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    absoluteImage: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: screenHeight,
        resizeMode: 'cover',
    },
    scrollContent: {
        paddingTop: Platform.OS === 'ios' ? 80 : 60,
    },
    heroSection: {
        height: screenHeight * 0.5,
        justifyContent: 'flex-end',
        paddingHorizontal: 24,
        marginBottom: 40,
    },
    heroContent: {
        width: '100%',
    },
    badgeContainer: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    promoBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        overflow: 'hidden',
    },
    promoBadgeText: {
        color: '#FFD700',
        fontSize: 10,
        fontWeight: '900' as any,
        marginLeft: 6,
        letterSpacing: 1,
    },
    brandContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    brandNameYasumi: {
        fontSize: width * 0.13,
        fontWeight: '900' as any,
        color: '#FFF',
        letterSpacing: -2,
        textShadowColor: 'rgba(0, 0, 0, 0.6)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 20,
    },
    brandNameHouse: {
        fontSize: width * 0.13,
        fontWeight: '900' as any,
        color: COLORS.primary,
        letterSpacing: -1.5,
        textShadowColor: 'rgba(255, 107, 53, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 15,
    },
    tagline: {
        fontSize: 18,
        color: '#FFF',
        lineHeight: 28,
        maxWidth: '90%',
        marginTop: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 15,
    },
    section: {
        paddingHorizontal: 24,
        marginBottom: 40,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '800' as any,
        color: '#FFF',
    },
    viewAll: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: '600' as any,
    },
    promoList: {
        gap: 16,
        paddingRight: 24,
    },
    promoCard: {
        width: width * 0.65,
        padding: 20,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        backgroundColor: 'rgba(20, 20, 20, 0.4)',
        overflow: 'hidden',
    },
    promoIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    promoTitle: {
        fontSize: 18,
        fontWeight: '700' as any,
        color: '#FFF',
        marginBottom: 4,
    },
    promoDesc: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
        marginBottom: 16,
    },
    welcomeText: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: '500' as any,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 10,
    },
    promoAction: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    promoLink: {
        fontSize: 14,
        fontWeight: 'bold' as any,
        marginRight: 4,
    },
    eventBanner: {
        width: '100%',
        height: 200,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    bannerGradient: {
        padding: 24,
        height: '60%',
        justifyContent: 'flex-end',
    },
    bannerTitle: {
        fontSize: 24,
        fontWeight: '900' as any,
        color: '#FFF',
    },
    bannerSubtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    happyHourCard: {
        flexDirection: 'row',
        padding: 24,
        borderRadius: 30,
        backgroundColor: 'rgba(255, 184, 0, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 184, 0, 0.3)',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
    },
    happyHourInfo: {
        flex: 1,
    },
    happyHourTitle: {
        fontSize: 20,
        fontWeight: '900' as any,
        color: '#FFB800',
        marginBottom: 4,
    },
    happyHourTime: {
        fontSize: 14,
        color: '#FFF',
        fontWeight: '700' as any,
        marginBottom: 4,
    },
    happyHourDesc: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.6)',
    },
    happyHourIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255, 184, 0, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: Platform.OS === 'ios' ? 40 : 24,
        borderTopWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    mainBtn: {
        height: 64,
        borderRadius: 22,
        overflow: 'hidden',
    },
    buttonGradient: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    btnText: {
        fontSize: 16,
        fontWeight: '900' as any,
        color: '#000',
        letterSpacing: 1,
        marginRight: 10,
    },
});

export default WelcomeScreen;
