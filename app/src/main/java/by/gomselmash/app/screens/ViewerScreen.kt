package by.gomselmash.app.screens

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import by.gomselmash.app.repository.ModelRepository

// Note: Actual Sceneview implementation may require fine-tuning based on the specific version setup
// This provides the structural compose wrapper required.
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ViewerScreen(
    modelId: String, 
    onNavigateBack: () -> Unit,
    onNavigateToInstruction: () -> Unit
) {
    val techModel = ModelRepository.getModelById(modelId)

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(techModel?.name ?: "3D Просмотр") },
                navigationIcon = {
                    IconButton(onClick = onNavigateBack) {
                        Icon(Icons.Default.ArrowBack, "Back")
                    }
                },
                actions = {
                    TextButton(onClick = onNavigateToInstruction) {
                        Text("Видео", color = MaterialTheme.colorScheme.primary)
                    }
                }
            )
        }
    ) { padding ->
        Surface(
            modifier = Modifier.fillMaxSize().padding(padding),
            color = MaterialTheme.colorScheme.background
        ) {
            // Placeholder: Requires io.github.sceneview:arsceneview Compose implementation
            // Typically initialized here, rendering model from techModel?.modelPath
            Text(
                text = "Sceneview Render Surface for ${techModel?.modelPath}",
                modifier = Modifier.padding(16.dp)
            )
        }
    }
}
