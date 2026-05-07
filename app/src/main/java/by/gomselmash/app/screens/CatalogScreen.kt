package by.gomselmash.app.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import by.gomselmash.app.components.GomselmashTopAppBar
import by.gomselmash.app.repository.ModelRepository
import by.gomselmash.app.repository.TechModel
import by.gomselmash.app.ui.theme.GomselmashRed

@Composable
fun CatalogScreen(
    onNavigateToScanner: () -> Unit,
    onNavigateToViewer: (String) -> Unit,
    onNavigateToInstruction: (String) -> Unit
) {
    val models = ModelRepository.getModels()

    Scaffold(
        topBar = {
            GomselmashTopAppBar(
                title = "АГРО ПОМОЩНИК",
                onCameraClick = onNavigateToScanner
            )
        }
    ) { padding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item { Spacer(modifier = Modifier.height(8.dp)) }
            
            items(models) { model ->
                TechModelCard(
                    model = model,
                    onClick = { onNavigateToViewer(model.id) },
                    onInstructionClick = { onNavigateToInstruction(model.id) }
                )
            }
            
            item { Spacer(modifier = Modifier.height(16.dp)) }
        }
    }
}

@Composable
fun TechModelCard(
    model: TechModel,
    onClick: () -> Unit,
    onInstructionClick: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable { onClick() },
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, GomselmashRed.copy(alpha = 0.2f)),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                modifier = Modifier.size(64.dp),
                shape = RoundedCornerShape(8.dp),
                color = Color.LightGray.copy(alpha = 0.3f)
            ) {
                // Placeholder for Coil image or local icon
                Box(contentAlignment = Alignment.Center, modifier = Modifier.fillMaxSize()) {
                    Text("📷", color = Color.Gray)
                }
            }

            Spacer(modifier = Modifier.width(16.dp))

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = model.name,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = model.description,
                    style = MaterialTheme.typography.bodyMedium,
                    color = Color.Gray
                )
                Spacer(modifier = Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    Text(
                        text = "Открыть спецификации",
                        style = MaterialTheme.typography.labelLarge,
                        color = GomselmashRed,
                        modifier = Modifier.clickable { onClick() }
                    )
                    Text(
                        text = "Инструкция",
                        style = MaterialTheme.typography.labelLarge,
                        color = Color.DarkGray,
                        modifier = Modifier.clickable { onInstructionClick() }
                    )
                }
            }
        }
    }
}
