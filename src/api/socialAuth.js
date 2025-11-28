const FRONT_BASE_URL =
    process.env.REACT_APP_FRONT_BASE_URL || window.location.origin;

const KAKAO_REST_API_KEY = process.env.REACT_APP_KAKAO_REST_API_KEY;

const NAVER_CLIENT_ID = process.env.REACT_APP_NAVER_CLIENT_ID;

const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;

const KAKAO_REDIRECT_URI = process.env.REACT_APP_KAKAO_REDIRECT_URI;
const KAKAO_DELETE_REDIRECT_URI =
    process.env.REACT_APP_KAKAO_DELETE_REDIRECT_URI;

const NAVER_REDIRECT_URI = process.env.REACT_APP_NAVER_REDIRECT_URI;
const NAVER_DELETE_REDIRECT_URI =
    process.env.REACT_APP_NAVER_DELETE_REDIRECT_URI;

const GOOGLE_REDIRECT_URI = process.env.REACT_APP_GOOGLE_REDIRECT_URI;
const GOOGLE_DELETE_REDIRECT_URI =
    process.env.REACT_APP_GOOGLE_DELETE_REDIRECT_URI;

const GOOGLE_SCOPE = process.env.REACT_APP_GOOGLE_SCOPE;

// 공통 state 생성 함수
const createRandomState = () => {
    if (window.crypto?.randomUUID) {
        return window.crypto.randomUUID();
    }
    return Math.random().toString(36).substring(2, 14);
};

export const buildKakaoAuthUrl = () => {
    return (
        "https://kauth.kakao.com/oauth/authorize" +
        `?response_type=code` +
        `&client_id=${encodeURIComponent(KAKAO_REST_API_KEY)}` +
        `&redirect_uri=${encodeURIComponent(KAKAO_REDIRECT_URI)}`
    );
};

export const buildNaverAuthUrl = () => {
    const state = createRandomState();
    return (
        "https://nid.naver.com/oauth2.0/authorize" +
        `?response_type=code` +
        `&client_id=${encodeURIComponent(NAVER_CLIENT_ID)}` +
        `&redirect_uri=${encodeURIComponent(NAVER_REDIRECT_URI)}` +
        `&state=${encodeURIComponent(state)}`
    );
};

export const buildGoogleAuthUrl = () => {
    const state = createRandomState();
    sessionStorage.setItem("google_oauth_state", state);

    return (
        `https://accounts.google.com/o/oauth2/v2/auth` +
        `?response_type=code` +
        `&client_id=${encodeURIComponent(GOOGLE_CLIENT_ID)}` +
        `&redirect_uri=${encodeURIComponent(GOOGLE_REDIRECT_URI)}` +
        `&scope=${encodeURIComponent(GOOGLE_SCOPE)}` +
        `&state=${encodeURIComponent(state)}`
    );
};

export const buildKakaoDeleteAuthUrl = () => {
    const state = createRandomState();
    return (
        "https://kauth.kakao.com/oauth/authorize" +
        `?response_type=code` +
        `&client_id=${encodeURIComponent(KAKAO_REST_API_KEY)}` +
        `&redirect_uri=${encodeURIComponent(KAKAO_DELETE_REDIRECT_URI)}` +
        `&state=${encodeURIComponent(state)}`
    );
};

export const buildNaverDeleteAuthUrl = () => {
    const state = createRandomState();
    return (
        "https://nid.naver.com/oauth2.0/authorize" +
        `?response_type=code` +
        `&client_id=${encodeURIComponent(NAVER_CLIENT_ID)}` +
        `&redirect_uri=${encodeURIComponent(NAVER_DELETE_REDIRECT_URI)}` +
        `&state=${encodeURIComponent(state)}`
    );
};

export const buildGoogleDeleteAuthUrl = () => {
    const state = createRandomState();
    sessionStorage.setItem("google_delete_state", state);

    return (
        "https://accounts.google.com/o/oauth2/v2/auth" +
        `?response_type=code` +
        `&client_id=${encodeURIComponent(GOOGLE_CLIENT_ID)}` +
        `&redirect_uri=${encodeURIComponent(GOOGLE_DELETE_REDIRECT_URI)}` +
        `&scope=${encodeURIComponent(GOOGLE_SCOPE)}` +
        `&state=${encodeURIComponent(state)}`
    );
};
