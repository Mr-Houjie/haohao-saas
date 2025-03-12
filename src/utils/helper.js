export const makeUploadHeader = () => {
    const token = localStorage.getItem('token');
    return {
        'X-Requested-With': null, 
        'Authorization': `Bearer ${token}`
    }
}