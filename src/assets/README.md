# Assets Folder - Instructions

This folder is where you should place your personal photos and music for the birthday website.

## 📸 Adding Photos

1. **Photo Files**: Add 6-8 photos to this folder
2. **Naming Convention**: Name them as:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - ... and so on

3. **Recommended Specifications**:
   - Format: JPG, JPEG, or PNG
   - Dimensions: 800x800px or higher (square format works best)
   - File size: Keep under 2MB per photo for optimal loading

4. **Update Gallery Component**:
   - Open `src/components/Gallery.jsx`
   - Uncomment the import statements at the top
   - Replace placeholder URLs with your imported photos

   Example:
   ```javascript
   import photo1 from '../assets/photo1.jpg';
   import photo2 from '../assets/photo2.jpg';
   // ... etc
   
   const photos = [
     {
       id: 1,
       src: photo1,  // Use the imported photo
       caption: 'Your custom caption here',
       alt: 'Memory 1'
     },
     // ... rest of photos
   ];
   ```

## 🎵 Adding Background Music

1. **Music File**: Add a music file named `music.mp3` to this folder
2. **Format**: MP3 format (recommended for browser compatibility)
3. **Duration**: 2-4 minutes is ideal
4. **File Size**: Keep under 5MB for faster loading
5. **Volume**: The code automatically sets volume to 50%, but you can adjust in `Surprise.jsx`

**Note**: The music will play when the user clicks the "Click for a Surprise" button in the Surprise section.

## 🎨 Tips for Best Results

- **Photo Quality**: Use high-resolution photos for best display quality
- **Consistent Style**: Try to use photos with similar lighting/color tones for a cohesive look
- **Captions**: Update the captions in Gallery.jsx to match your actual photos
- **Music Choice**: Choose an upbeat, happy song that fits the birthday celebration mood
- **Copyright**: Make sure you have the rights to use any music you add

## 🚀 After Adding Files

1. Save all your files in this folder
2. Update the Gallery.jsx component with proper imports
3. Run `npm run dev` to see your changes
4. The website will automatically reload with your personal content!

---

**Need Help?** Check the main README.md in the project root for more detailed instructions.
