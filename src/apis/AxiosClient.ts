import { Notification } from '@/utils';
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { camelizeKeys, decamelizeKeys } from 'humps';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5272/api';

const AxiosClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'content-type': 'application/json',
    },
});

// handle request to convert all api requests to snake_case
AxiosClient.interceptors.request.use(async (config: AxiosRequestConfig) => {
    const newConfig = { ...config };

    if (newConfig.headers && newConfig.headers['Content-Type'] === 'multipart/form-data') return newConfig;

    // convert request to snake_case
    if (config.params) {
        newConfig.params = decamelizeKeys(config.params);
    }
    if (config.data) {
        newConfig.data = decamelizeKeys(config.data);
    }

    return newConfig;
});

// handle response to convert all api responses to camelCase
AxiosClient.interceptors.response.use(
    (response: AxiosResponse) => {
        if (response && response.data) {
            if (!response.data.status || response.data.code === 400 || response.data.code === 403) {
                switch (response.data.code) {
                    case 400:
                        // handle error
                        break;
                    case 403:
                        // handle error
                        break;
                    default:
                        Notification('error', response?.data?.message);
                        break;
                }
            }
            // cover response to camelCase
            return camelizeKeys(response.data);
        }

        return response;
    },
    (error) => {
        // Handle errors
        error?.response?.data?.message && Notification('error', error?.response?.data?.message);
        return error;
    }
);

export default AxiosClient;
