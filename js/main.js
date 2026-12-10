import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {showDataError} from './messages.js';
import {initFilters} from './filters.js';
import './upload-form.js';

const initApp = async () => {
  try {
    const photos = await getData();
    renderPictures(photos);
    initFilters(photos);
  } catch (err) {
    showDataError(err.message);
  }
};

initApp();
