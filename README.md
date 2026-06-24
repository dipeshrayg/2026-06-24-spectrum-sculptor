# Spectrum Sculptor

Spectrum Sculptor is a mesmerizing real-time GLSL shader art piece that explores dynamic spectral fluidity and light bending. The combination of geometric distortions, smooth transitions, and vibrant neon hues on a dark navy backdrop creates an engaging visual experience. The application also features intuitive HUD-style controls to interact with the shader parameters in real-time.

## Features
- **Dynamic Visuals**: Fluid-like motion and spectral distortions rendered in real-time using GLSL shader techniques.
- **Intuitive Controls**: Adjust wave intensity, primary color, and motion speed, or reset to default settings via a user-friendly interface.
- **Customizable Aesthetics**: Users can explore different visual configurations and create their own unique effects.

## How to Run
This project is a single-page web application. No additional setup or external servers are needed. Follow these steps to view and interact with the Spectrum Sculptor:

1. Clone or download the repository.
2. Open `index.html` in any modern web browser (e.g., Chrome, Firefox, Edge).
3. Enjoy the mesmerizing visuals and use the controls to customize the experience.

## Controls
The Spectrum Sculptor provides the following interactive controls:

1. **Wave Intensity**
   - **Control**: Slider (input range)
   - **Description**: Adjusts the intensity of the wave-like distortions in the shader.
   - **Default Value**: 0.5
   - **Range**: 0.1 to 2.0
   - **Visual Response**: Increasing the value results in more pronounced undulations, while decreasing it smoothens the visuals.

2. **Primary Color**
   - **Control**: Color Picker (input color)
   - **Description**: Changes the primary color of the shader visuals.
   - **Default Value**: Cyan (#00ffff)
   - **Visual Response**: Alters the color scheme of the output to match the selected color.

3. **Speed Control**
   - **Control**: Slider (input range)
   - **Description**: Controls the speed of the fluid-like motion in the visuals.
   - **Default Value**: 1.0
   - **Range**: 0.1 to 5.0
   - **Visual Response**: Higher values accelerate the motion, while lower values slow it down.

4. **Reset**
   - **Control**: Button
   - **Description**: Resets all parameters (wave intensity, primary color, and speed) to their default values.
   - **Visual Response**: Instantly reverts the shader visuals to the initial state.

## What It Demonstrates
Spectrum Sculptor showcases the power of modern WebGL and GLSL to create highly dynamic and visually engaging shader art. Key techniques demonstrated include:

- **Fractal Brownian Motion (FBM)**: Generates smooth, layered noise for natural-looking patterns.
- **Domain Warping**: Distorts the domain of the noise to create fluid, flowing effects.
- **Spectral Coloring**: Uses sinusoidal functions and color blending to achieve vibrant, neon-like hues.
- **Interactivity**: Allows real-time modification of shader parameters via WebGL uniforms for a highly customizable experience.
- **Responsive Design**: Automatically adjusts the aspect ratio of visuals to match the browser window, ensuring an optimal viewing experience on any device.

## Project Structure
The project consists of the following files:

- **index.html**: The main webpage containing the canvas element for rendering and UI controls for interactivity.
- **shader.frag**: The GLSL fragment shader responsible for rendering the dynamic visuals.
- **script.js**: Manages the WebGL context, passes user input to shader uniforms, and handles the animation loop.
- **styles.css**: Defines the visual aspects of the webpage, including layout and styling for controls and the canvas.
- **README.md**: Provides an overview of the project, instructions, controls, and a description of what it demonstrates.

## Technologies Used
- **WebGL**: For rendering the shader on a canvas element.
- **GLSL**: To define the fragment shader and create the dynamic visuals.
- **HTML/CSS/JavaScript**: For the webpage structure, styling, and interactivity.

## License
This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT). Feel free to explore, modify, and share the code.

## Acknowledgments
Special thanks to the shader and graphics programming community for inspiration and resources on advanced GLSL techniques. This project aims to contribute to the growing appreciation for shader art and interactive graphics in the browser.

---
Explore, interact, and sculpt your spectrum of light with **Spectrum Sculptor**!