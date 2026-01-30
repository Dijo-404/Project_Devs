# Automated Construction Progress Monitoring

This project allows for automated monitoring of construction sites using drone photogrammetry and 3D reconstruction.

## Features

- **3D Site Model**: View current and previous scans of the construction site.
- **Progress Monitoring**: Track overall completion against the planned schedule.
- **Heatmaps**: Visualize construction activity zones.
- **Automated Alerts**: Receive notifications for delays or issues.

## Project Structure

- `src/`: React frontend application.
- `models/`: Directory for pretrained models.
    - `aa_rmvsnet.pth`: 3D reconstruction model.
    - `crack_detection_model.pth`: Crack detection model.
- `backend/`: Python scripts for 3D building reconstruction (AA-RMVSNet).

## Getting Started

### Frontend

1.  Install dependencies:
    ```sh
    npm install
    ```
2.  Run the development server:
    ```sh
    npm run dev
    ```

### Backend (3D Reconstruction)

To use the 3D reconstruction features, you will need a Python environment (Python 3.6+ recommended).

1.  **Install Dependencies**:
    It is recommended to use a virtual environment or Conda.
    ```sh
    # Example using pip
    pip install torch torchvision opencv-python plyfile tensorboardx numpy
    
    # Or using Conda (recommended for older CUDA versions)
    # conda install pytorch==1.1.0 torchvision==0.3.0 cudatoolkit=10.0 -c pytorch
    # conda install -c conda-forge py-opencv plyfile tensorboardx
    ```

2.  **Run the Reconstruction**:
    Navigate to the `backend` directory and run the evaluation script.
    ```sh
    cd backend
    python eval.py --testpath <your_data_path> --outdir <output_path> --loadckpt ../models/aa_rmvsnet.pth
    ```
    
    *Note: The reconstruction model (AA-RMVSNet) requires a CUDA-capable GPU for optimal performance.*

## Technologies

- **Frontend**: React, Vite, Tailwind CSS, Three.js (via react-three-fiber).
- **Backend**: Python, PyTorch (AA-RMVSNet).

## License

[License Information]
