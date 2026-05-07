package by.gomselmash.app.repository

data class TechModel(
    val id: String,
    val name: String,
    val description: String,
    val modelPath: String,
    val videoPath: String
)

object ModelRepository {
    fun getModels(): List<TechModel> {
        return listOf(
            TechModel(
                id = "palesse_gs2124",
                name = "GS2124",
                description = "Зерноуборочный комбайн",
                modelPath = "models/gs2124.glb",
                videoPath = "https://example.com/video1.mp4"
            ),
            TechModel(
                id = "palesse_fs80",
                name = "FS80",
                description = "Кормоуборочный комбайн",
                modelPath = "models/fs80.glb",
                videoPath = "https://example.com/video2.mp4"
            )
        )
    }

    fun getModelById(id: String): TechModel? {
        return getModels().find { it.id == id }
    }
}
